import { GenericRepository } from "src/repositories/generic.repository";
import { Knex } from "knex";
import constants from "src/constants";
import { Inject, Injectable, Scope } from "@nestjs/common";
import { REQUEST } from "@nestjs/core";
import { type RequestWithProjectAndEntityType } from "src/common/types";
import { DatabaseService } from "src/database/database.service";
import { Section, SectionEntity } from "@repo/shared";

/**
 * @deprecated Use types from shared library
 */
class SectionOld {
  id: number;
  logical_name: string;
  physical_name: string;
  section_for: "model" | "page";
  created_at: Date;
  updated_at: Date;
}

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

  getAll(connection: Knex, project: string): Promise<SectionOld[]> {
    return connection
      .withSchema(project)
      .from(constants.database.tables.tenant.sections);
  }
  get(connection: Knex, project: string, id: string): Promise<SectionOld> {
    return connection
      .withSchema(project)
      .from(constants.database.tables.tenant.sections)
      .where({
        id,
      })[0];
  }
  create(
    connection: Knex,
    project: string,
    item: SectionOld,
  ): Promise<SectionOld> {
    return connection
      .withSchema(project)
      .from(constants.database.tables.tenant.sections)
      .insert(item);
  }
  update(
    connection: Knex,
    project: string,
    id: string,
    item: SectionOld,
  ): Promise<SectionOld> {
    return connection
      .withSchema(project)
      .from(constants.database.tables.tenant.sections)
      .where({ id })
      .update(item);
  }
  delete(connection: Knex, project: string, id: string): Promise<SectionOld> {
    return connection
      .withSchema(project)
      .from(constants.database.tables.tenant.sections)
      .where({ id })
      .del();
  }
}
