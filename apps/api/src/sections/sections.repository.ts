import { Inject, Injectable, Scope } from "@nestjs/common";
import { REQUEST } from "@nestjs/core";
import { type RequestWithProjectAndEntityType } from "src/common/types";
import { DatabaseService } from "src/database/database.service";
import { EntityTypes, Section, SectionEntity } from "@chow/shared";

@Injectable({ scope: Scope.REQUEST })
export class SectionsRepository {
  constructor(
    @Inject(REQUEST)
    private request: RequestWithProjectAndEntityType,
    private readonly database: DatabaseService,
  ) {}

  async readOneById(id: number): Promise<Section | null> {
    const [section] = await this.database.connection
      .withSchema(this.request.project.physical_name)
      .from("sections")
      .where({ id });

    if (!section) {
      return null;
    }

    return SectionEntity.fromRaw(section);
  }

  async readAll(entityType: EntityTypes): Promise<Array<Section>> {
    const query = this.database.connection
      .withSchema(this.request.project.physical_name)
      .from("sections");
    if (entityType) {
      query.where({ entity_type: entityType });
    }
    const sections = await query;

    return sections.map((section) => SectionEntity.fromRaw(section));
  }

  // get(connection: Knex, project: string, id: string): Promise<SectionOld> {
  //   return connection
  //     .withSchema(project)
  //     .from(constants.database.tables.tenant.sections)
  //     .where({
  //       id,
  //     })[0];
  // }
  // create(
  //   connection: Knex,
  //   project: string,
  //   item: SectionOld,
  // ): Promise<SectionOld> {
  //   return connection
  //     .withSchema(project)
  //     .from(constants.database.tables.tenant.sections)
  //     .insert(item);
  // }
  // update(
  //   connection: Knex,
  //   project: string,
  //   id: string,
  //   item: SectionOld,
  // ): Promise<SectionOld> {
  //   return connection
  //     .withSchema(project)
  //     .from(constants.database.tables.tenant.sections)
  //     .where({ id })
  //     .update(item);
  // }
  // delete(connection: Knex, project: string, id: string): Promise<SectionOld> {
  //   return connection
  //     .withSchema(project)
  //     .from(constants.database.tables.tenant.sections)
  //     .where({ id })
  //     .del();
  // }
}
