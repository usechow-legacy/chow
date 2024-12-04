import {
  Injectable,
  InternalServerErrorException,
  NotFoundException,
  UnprocessableEntityException,
} from '@nestjs/common';
import { InjectPinoLogger, PinoLogger } from 'nestjs-pino';
import { FieldTypeEnum } from 'src/constants/fieldTypes';
import { validateAndFormatContent } from 'src/content/lib/validation';
import {
  Filters,
  Pagination,
  Populates,
  Sorts,
} from 'src/content/types/content.types';
import { DatabaseService } from 'src/database/database.service';
import { MediaService } from 'src/media/media.service';
import { Project } from 'src/projects/entities';
import { EntitiesService } from 'src/entities/entities.service';
import { ContentRepository } from './content.repository';
import { ConfigService } from '@nestjs/config';
import { parseInt } from 'lodash';
import { Field } from 'src/fields/entities/field.entity';

@Injectable()
export class ContentService {
  constructor(
    private readonly configService: ConfigService,
    private databaseService: DatabaseService,
    private readonly repository: ContentRepository,
    private readonly entities: EntitiesService,
    private mediaService: MediaService,
    @InjectPinoLogger(ContentService.name)
    private readonly logger: PinoLogger,
  ) {}

  async findAllByRelationId(
    project: Project,
    fieldPhysicalName: string,
    pagination: Pagination,
    sorts: Sorts,
    populates: Populates,
    filters: Filters,
  ) {
    const [model] = await this.databaseService.connection
      .withSchema(project.physical_name)
      .from('relations')
      .join('models', 'relations.destination_model', 'models.physical_name')
      .select('models.*')
      .where({
        field: fieldPhysicalName,
      });

    if (!model)
      throw new NotFoundException([
        'fieldPhysicalName provided not found in relations',
      ]);

    return this.findAll(
      project,
      model.physical_name,
      pagination,
      sorts,
      populates,
      filters,
    );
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

    let content = await this.repository.readAll(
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
          message: 'Field not found in entity fields',
          input: { fields: entity.fields, got: po },
          response: [`field '${po.field}' not found`],
        });
      }
      if (field.type != FieldTypeEnum.RELATION) {
        throw new UnprocessableEntityException({
          message: 'Cannot apply populate on non-relation fields',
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

    // TODO: Relation checks (move to the following loop)
    // for (const field of entity.fields) {
    //   if (field.type === FieldTypeEnum.RELATION) {
    //     for (const contentRow of content) {
    //       const [relation] = await this.databaseService.connection
    //         .withSchema(project.physical_name)
    //         .from('relations')
    //         .where({ field: field.physicalName });

    //       const relatedContent = await this.databaseService.connection
    //         .withSchema(project.physical_name)
    //         .from(relation.relation_table)
    //         .join(
    //           `m_${relation.destination_model}`,
    //           `m_${relation.destination_model}.id`,
    //           `${relation.relation_table}.${relation.destination_model}`,
    //         )
    //         .where({ [`${relation.relation_table}.${modelPhysicalName}`]: contentRow.id })
    //         .select(`m_${relation.destination_model}.*`);
    //       contentRow[field.physical_name] = { display_field: relation.display_field, values: relatedContent };
    //     }
    //   }
    // }

    // Populate MEDIA & RELATIONS
    content = content.map(async (row) => {
      let newRow = { ...row };
      await Promise.all(
        entity.fields.map(async (field) => {
          if (row[field.physicalName] === null) {
            newRow = { ...newRow, [field.physicalName]: [] };
          } else {
            if (field.type === FieldTypeEnum.MEDIA) {
              const medias = [];
              for (const mediaId of row[field.physicalName]) {
                medias.push(
                  await this.mediaService.findOne(
                    this.databaseService.connection,
                    project,
                    mediaId,
                  ),
                );
              }
              newRow = {
                ...newRow,
                [field.physicalName]: medias,
              };
            } else if (field.type === FieldTypeEnum.RELATION) {
              if (populates[field.physicalName]) {
                // TODO: Populate relation
              }
            }
          }
        }),
      );

      return newRow;
    });

    const [totalItems] = await this.databaseService.connection
      .withSchema(project.physical_name)
      .from(`m_${entity.physicalName}`)
      .count('id');

    try {
      return {
        data: await Promise.all(content),
        pagination: {
          ...pagination,
          has_more: hasMore,
          total: parseInt(totalItems.count),
          prev:
            pagination.page > 0
              ? `${this.configService.get('host')}/v1/content?page=${pagination.page - 1}&limit=${pagination.limit}`
              : null,
          next: hasMore
            ? `${this.configService.get('host')}/v1/content?page=${pagination.page + 1}&limit=${pagination.limit}`
            : null,
        },
      };
    } catch (error) {
      this.logger.error(error);
      throw new InternalServerErrorException();
    }
  }

  /**
   * Retrieves a single piece of content for a given model and content id.
   *
   * @param project - The project for which the content is being retrieved.
   * @param modelPhysicalName - The physical name of the model for which the content is being retrieved.
   * @param contentId - The id of the content to be retrieved.
   *
   * @returns The requested content, including any related content.
   *
   * @throws BadRequestException - If the model name is not provided or if the content id is not provided.
   * @throws NotFoundException - If the model is not found or if the content is not found.
   */
  async findOne(entityName: string, id: number) {
    // 3. read relation fields
    // 4. populate relations
    const entity = await this.entities.findOne(entityName);
    const complexFields = this._getComplexFields(entity.fields);

    const item = await this.repository.readOne(entity, id);

    await Promise.all(
      complexFields.media.map(async (field) => {
        const media = await this.mediaService.readMediaByIds(
          'acme_project',
          item[field.physicalName],
        );

        item[field.physicalName] = media;
      }),
    );

    // for (const field of complexFields.media) {
    //   const media = await this.mediaService.readMediaByIds(
    //     'acme_project',
    //     item[field.physicalName],
    //   );
    //
    //   item[field.physicalName] = media;
    // }

    return item;

    // for (const field of model.fields) {
    //   if (field.type === FieldTypeEnum.MEDIA) {
    //     // If field is null, skip
    //     if (requestedContent[field.physical_name] === null) {
    //       requestedContent[field.physical_name] = [];
    //       continue;
    //     }
    //
    //     // Loop through the array of media ids and get the media
    //     requestedContent[field.physical_name] = await Promise.all(
    //       requestedContent[field.physical_name].map(async (id: number) => {
    //         return this.mediaService.findOne(this.databaseService.connection, project, id);
    //       }),
    //     );
    //   }
    //
    //   if (field.type === FieldTypeEnum.RELATION) {
    //     // Get the related content
    //     const relatedContent = await this.databaseService.connection
    //       .withSchema(project.physical_name)
    //       .from(field.relation.relation_table)
    //       .select(`m_${field.relation.destination_model}.*`)
    //       .join(
    //         `m_${field.relation.destination_model}`,
    //         `m_${field.relation.destination_model}.id`,
    //         `${field.relation.relation_table}.${field.relation.destination_model}`,
    //       )
    //       .where({ [model.physical_name]: requestedContent.id });
    //
    //     requestedContent[field.physical_name] = relatedContent;
    //   }
    // }
    //
    //    return requestedContent;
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
            message: 'An error occured while reading field metadata',
          });
        }

        const relation = await this.repository.getRelationMetadata(field.id);
        await this.repository.checkIfRelationItemsExists(
          relation.target,
          value as Array<number>,
        );

        await this.repository.handleCreateRelationContent(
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

    return this.repository.updateContent(entity, contentId, fields);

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
        if (current.type === FieldTypeEnum.MEDIA) {
          return { ...acc, media: [...acc['media'], current] };
        }

        if (current.type === FieldTypeEnum.RELATION) {
          return { ...acc, relation: [...acc['relation'], current] };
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
