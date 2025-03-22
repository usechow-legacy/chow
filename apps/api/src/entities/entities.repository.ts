import { Entity, EntityEntity } from "@chow/shared";
import { Inject, Injectable, NotFoundException, Scope } from "@nestjs/common";
import { REQUEST } from "@nestjs/core";
import { type RequestWithProjectAndEntityType } from "src/common/types";
import { DatabaseService } from "src/database/database.service";
import { getEntityTypeFromRequest } from "src/lib/utils";
import { CreateEntityDto } from "./dto/create-entity.dto";
import { UpdateEntityDto } from "./dto/update-entity.dto";
import { getTableName } from "./entities/entity.entity";

@Injectable({ scope: Scope.REQUEST })
export class EntitiesRepository {
  constructor(
    @Inject(REQUEST)
    private request: RequestWithProjectAndEntityType,
    private readonly database: DatabaseService,
  ) {}

  async getSection(id: number) {
    const [section] = await this.database.connection
      .withSchema(this.request.project.physical_name)
      .from("sections")
      .where({ id, entity_type: this.request.params.entity_type });

    return section;
  }

  async readEntityByPhysicalName(name: string): Promise<Entity> | null {
    const [entity] = await this.database.connection
      .withSchema(this.request.project.physical_name)
      .from("entities")
      .where({
        physical_name: name,
        entity_type: this.request.params.entity_type,
      });
    if (!entity) {
      return null;
    }

    const fields = await this.database.connection
      .withSchema(this.request.project.physical_name)
      .from("fields")
      .select(
        "fields.*",
        "relations.target",
        "relations.display_field",
        "relations.type as relation_type",
      )
      .where({ entity: entity.id })
      .leftJoin("relations", "fields.id", "relations.field")
      .orderBy("id");

    return EntityEntity.fromRaw({ ...entity, fields });
  }

  async readEntityById(id: number): Promise<Entity> {
    const [entity] = await this.database.connection
      .withSchema(this.request.project.physical_name)
      .from("entities")
      .where({
        id,
      });
    if (!entity) {
      throw new NotFoundException({ message: "Entity not found." });
    }

    return entity ? EntityEntity.fromRaw(entity) : null;
  }

  async readEntities(): Promise<Array<Entity>> {
    const entities = await this.database.connection
      .withSchema(this.request.project.physical_name)
      .from("entities")
      .where({ entity_type: this.request.params.entity_type });

    return entities.map((entity) => EntityEntity.fromRaw(entity));
  }

  async readEntitiesBySection(id: number): Promise<Array<Entity>> {
    const entities = await this.database.connection
      .withSchema(this.request.project.physical_name)
      .from("entities")
      .where({ section: id });

    return entities.map((entity) => EntityEntity.fromRaw(entity));
  }

  async createTable(input: CreateEntityDto): Promise<Entity> {
    const transaction = await this.database.connection.transaction();

    await transaction.schema
      .withSchema(this.request.project.physical_name)
      .createTable(
        getTableName(
          input.physical_name,
          getEntityTypeFromRequest(this.request),
        ),
        (table) => {
          table.increments("id");
          table.timestamps(false, true);
        },
      );
    const [entity] = await transaction
      .withSchema(this.request.project.physical_name)
      .table("entities")
      .insert({
        logical_name: input.logical_name,
        physical_name: input.physical_name,
        description: input.description,
        section: input.section,
        entity_type: getEntityTypeFromRequest(this.request),
      })
      .returning("*");
    await transaction.commit();

    return entity ? EntityEntity.fromRaw(entity) : null;
  }

  async updateEntity(name: string, input: UpdateEntityDto): Promise<Entity> {
    const [entity] = await this.database.connection
      .withSchema(this.request.project.physical_name)
      .table("entities")
      .update(input)
      .where({
        physical_name: name,
        entity_type: this.request.params.entity_type,
      })
      .returning("*");

    return entity ? EntityEntity.fromRaw(entity) : null;
  }

  async removeEntityByName(name: string): Promise<Entity> {
    const transaction = await this.database.connection.transaction();

    const [entity] = await transaction
      .withSchema(this.request.project.physical_name)
      .table("entities")
      .del()
      .where({
        physical_name: name,
        entity_type: this.request.params.entity_type,
      })
      .returning("*");

    const table_name = getTableName(name, entity.entity_type);
    await transaction.schema
      .withSchema(this.request.project.physical_name)
      .dropTable(table_name);

    await transaction.commit();

    return entity ? EntityEntity.fromRaw(entity) : null;
  }
}
