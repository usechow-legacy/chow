import { Field, FieldType } from "@chow/shared";
import {
  Injectable,
  InternalServerErrorException,
  NotFoundException,
  UnprocessableEntityException,
} from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { parseInt } from "lodash";
import { InjectPinoLogger, PinoLogger } from "nestjs-pino";
import { validateAndFormatContent } from "src/content/lib/validation";
import {
  Filters,
  Pagination,
  Populates,
  Sorts,
} from "src/content/types/content.types";
import { DatabaseService } from "src/database/database.service";
import { EntitiesService } from "src/entities/entities.service";
import { MediaService } from "src/media/media.service";
import { Project } from "src/projects/entities";
import { ContentRepository } from "./content.repository";
import { FieldsService } from "src/fields/fields.service";

@Injectable()
export class ContentService {
  constructor(
    private readonly configService: ConfigService,
    private databaseService: DatabaseService,
    private readonly repository: ContentRepository,
    private readonly entities: EntitiesService,
    private readonly fields: FieldsService,
    private mediaService: MediaService,
    @InjectPinoLogger(ContentService.name)
    private readonly logger: PinoLogger,
  ) {}

  async findByRelationFieldName(
    project: Project,
    entity: string,
    fieldPhysicalName: string,
    pagination: Pagination,
    sorts: Sorts,
    populates: Populates,
    query?: string,
  ) {
    const field = await this.fields.findOne(entity, fieldPhysicalName);
    const relation = await this.databaseService.connection
      .withSchema(project.physical_name)
      .from("relations")
      .select("relations.*")
      .where({ field: field.id })
      .first();

    if (!relation) {
      throw new NotFoundException(["relation not found"]);
    }

    const displayField = await this.fields.findOneById(relation.display_field);

    const model = await this.databaseService.connection
      .withSchema(project.physical_name)
      .from("entities")
      .select("entities.*")
      .where({ id: relation.target })
      .first();

    if (!model) {
      throw new NotFoundException([
        "fieldPhysicalName provided not found in relations",
      ]);
    }

    const content = await this.findAll(
      project,
      model.physical_name,
      pagination,
      sorts,
      populates,
      [{ field: displayField.physicalName, filter: "co", value: query || "" }],
    );

    return {
      ...content,
      data: content.data.map((item) => ({
        value: item.id,
        label: item[displayField.physicalName],
      })),
    };
  }

  async findAll(
    project: Project,
    entityName: string,
    pagination: Pagination,
    sorts: Sorts,
    populates: Populates,
    filters: Filters,
  ) {
    const entity = await this.entities.findOne(entityName);

    const content = await this.repository.readAll(
      entity,
      pagination,
      sorts,
      filters,
    );

    // Checks that every 'populate' filter is applied to a relation
    populates.forEach((po) => {
      const field = entity.fields.find(
        (field) => field.physicalName == po.field,
      );
      if (!field) {
        throw new NotFoundException({
          message: "Field not found in entity fields",
          input: { fields: entity.fields, got: po },
          response: [`field '${po.field}' not found`],
        });
      }
      if (field.type !== FieldType.RELATION) {
        throw new UnprocessableEntityException({
          message: "Cannot apply populate on non-relation fields",
          response: [`'${po.field}' is not a relation field`],
          input: { filter: { ...po }, field },
        });
      }
    });

    let hasMore = false;
    if (content.length > pagination.limit) {
      content.pop();
      hasMore = true;
    }

    const complexFields = this._getComplexFields(entity.fields);

    const complexFieldsPromises = [];
    content.map((item) => {
      complexFields.media.map(async (field) => {
        complexFieldsPromises.push(
          this.mediaService
            .readMediaByIds(
              project.physical_name,
              item[field.physicalName] || [],
            )
            .then((media) => {
              item[field.physicalName] = media;
            }),
        );
      });
    });

    content.map((item) => {
      complexFields.relation.map(async (field) => {
        complexFieldsPromises.push(
          this.repository
            .getRelationMetadata(field.id)
            .then((relation) => {
              return this.repository.readRelationDataByIds(
                entity.physicalName,
                relation.target,
                relation.table,
                item.id,
              );
            })
            .then((value) => {
              item[field.physicalName] = value;
            }),
        );
      });
    });
    await Promise.all(complexFieldsPromises);

    const [totalItems] = await this.databaseService.connection
      .withSchema(project.physical_name)
      .from(`m_${entity.physicalName}`)
      .count("id");

    try {
      return {
        data: await Promise.all(content),
        pagination: {
          ...pagination,
          has_more: hasMore,
          total: parseInt(totalItems.count),
          prev:
            pagination.page > 0
              ? `${this.configService.get("host")}/v1/content?page=${pagination.page - 1}&limit=${pagination.limit}`
              : null,
          next: hasMore
            ? `${this.configService.get("host")}/v1/content?page=${pagination.page + 1}&limit=${pagination.limit}`
            : null,
        },
      };
    } catch (error) {
      this.logger.error(error);
      throw new InternalServerErrorException();
    }
  }

  async findOne(projectName: string, entityName: string, id: number) {
    const entity = await this.entities.findOne(entityName);
    const complexFields = this._getComplexFields(entity.fields);

    const item = await this.repository.readOne(entity, id);

    const mediaPromises = complexFields.media.map(async (field) => {
      item[field.physicalName] = await this.mediaService.readMediaByIds(
        projectName,
        item[field.physicalName],
      );
    });

    const relationPromises = complexFields.relation.map(async (field) => {
      const relation = await this.repository.getRelationMetadata(field.id);
      item[field.physicalName] = await this.repository.readRelationDataByIds(
        entity.physicalName,
        relation.target,
        relation.table,
        item.id,
      );
    });

    await Promise.all([...mediaPromises, ...relationPromises]);

    return item;
  }

  async create(
    project: Project,
    entityName: string,
    createContentDto: Record<string, unknown>,
  ) {
    const entity = await this.entities.findOne(entityName);

    const { fields, relations } = await validateAndFormatContent(
      project.physical_name,
      entity,
      createContentDto,
      this.databaseService.connection,
    );

    const [transaction, savedItem] =
      await this.repository.saveContentPrimitiveData(
        entity.physicalName,
        fields,
      );

    await Promise.all(
      Object.entries(relations).map(async ([fieldPhysicalName, value]) => {
        const field = entity.fields.find(
          (field) => field.physicalName === fieldPhysicalName,
        );
        if (!field) {
          throw new InternalServerErrorException({
            message: "An error occured while reading field metadata",
          });
        }

        const relation = await this.repository.getRelationMetadata(field.id);
        await this.repository.checkIfRelationItemsExists(
          relation.target,
          value as Array<number>,
        );

        await this.repository.handleCreateOrUpdateRelationContent(
          transaction,
          relation,
          value as Array<number>,
          entity.physicalName,
          savedItem.id,
        );
      }),
    );

    await transaction.commit();

    return { ...savedItem, ...relations };
  }

  async update(
    project: string,
    entityName: string,
    contentId: number,
    content: Record<string, unknown>,
  ) {
    const entity = await this.entities.findOne(entityName);

    // TODO: Update validation
    const { fields, relations } = await validateAndFormatContent(
      project,
      entity,
      content,
      this.databaseService.connection,
      true,
    );

    return this.repository.updateContent(entity, contentId, fields, relations);

    // const transaction = await this.databaseService.connection.transaction();
    // try {
    //   const hasFields = !!Object.keys(fields).length;
    //
    //   const [item] = hasFields
    //     ? await this.databaseService.connection
    //         .withSchema(project.physical_name)
    //         .transacting(transaction)
    //         .table(`m_${model.physicalName}`)
    //         .update(fields)
    //         .where({ id: contentId })
    //         .returning('*')
    //     : await this.databaseService.connection
    //         .withSchema(project.physical_name)
    //         .transacting(transaction)
    //         .table(`m_${model.physicalName}`)
    //         .where({ id: contentId });
    //
    //   const promises = model.fields.map(async (field) => {
    //     if (field.type !== FieldTypeEnum.RELATION) return;
    //     const currentRelationToAdd = relations[field.physicalName];
    //     if (!currentRelationToAdd) return;
    //
    //     const relationMetadata = await getRelationMetadata({
    //       connection: this.databaseService.connection,
    //       schema: project.physical_name,
    //       transaction,
    //       field: field.physicalName,
    //     });
    //
    //     await this.databaseService.connection
    //       .withSchema(project.physical_name)
    //       .transacting(transaction)
    //       .from(relationMetadata.relationTable)
    //       .del()
    //       .where({ [relationMetadata.source]: item.id });
    //
    //     if (currentRelationToAdd.length === 0) {
    //       item[field.physicalName] = [];
    //       return;
    //     }
    //
    //     item[field.physicalName] = await addRelationItems({
    //       connection: this.databaseService.connection,
    //       transaction,
    //       project: project.physical_name,
    //       field: field.physicalName,
    //       item: item.id,
    //       data: currentRelationToAdd,
    //     });
    //   });
    //
    //   await Promise.all(promises);
    //   await transaction.commit();
    //
    //   return item;
    // } catch (error) {
    //   transaction.rollback();
    //   throw new InternalServerErrorException({
    //     message: 'Error creating content',
    //     error: error.message,
    //     stack: error.stack,
    //     data: {
    //       project: project.physical_name,
    //       model: model.physicalName,
    //       input: content,
    //     },
    //   });
    // }
  }

  async remove(entityName: string, id: number) {
    const entity = await this.entities.findOne(entityName);
    return this.repository.remove(entity, id);

    // if (!modelPhysicalName) throw new BadRequestException(['model name must be present in the url']);
    //
    // const [model] = await this.databaseService.connection
    //   .withSchema(project.physical_name)
    //   .from(constants.database.tables.tenant.models)
    //   .where({
    //     physical_name: modelPhysicalName,
    //   });
    //
    // if (!model) {
    //   throw new NotFoundException({
    //     message: 'Model not found',
    //     input: { project, model: modelPhysicalName, content: contentId },
    //   });
    // }
    //
    // const [deletedContent] = await this.databaseService.connection
    //   .withSchema(project.physical_name)
    //   .from(`m_${model.physical_name}`)
    //   .del()
    //   .where({
    //     id: contentId,
    //   })
    //   .returning('*');
    //
    // if (!deletedContent) {
    //   throw new NotFoundException({
    //     message: 'Content not found',
    //     input: { project, model: modelPhysicalName, content: contentId },
    //   });
    // }
    //
    // // TODO: elimina righe di altre relazioni
    // // await connection.withSchema(project.physical_name).from(constants.database.tables.tenant.relations).del().where({
    // //   id_1: deletedContent.id,
    // // });
    //
    // return deletedContent;
  }

  private _getComplexFields(fields: Array<Field>): {
    media: Array<Field>;
    relation: Array<Field>;
  } {
    return fields.reduce(
      (acc, current) => {
        if (current.type === FieldType.MEDIA) {
          return { ...acc, media: [...acc["media"], current] };
        }

        if (current.type === FieldType.RELATION) {
          return { ...acc, relation: [...acc["relation"], current] };
        }

        return acc;
      },
      {
        media: [],
        relation: [],
      },
    );
  }
}
