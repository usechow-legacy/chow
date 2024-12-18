import {
  Injectable,
  InternalServerErrorException,
  OnApplicationBootstrap,
} from '@nestjs/common';
import { Knex } from 'knex';
import constants from 'src/constants';
import { Project } from 'src/projects/entities/project.entity';
import path from 'path';
import { Connection } from './connection';

@Injectable()
export class DatabaseService implements OnApplicationBootstrap {
  constructor(private readonly database: Connection) {}

  get connection(): Knex {
    return this.database.connection;
  }

  async onApplicationBootstrap() {
    const projects: Project[] = await this.database
      .connection(constants.database.tables.main.projects)
      .select('*');

    projects.forEach(async (project) => {
      await this.createProjectSchema(project.physical_name);
    });
  }

  async createProjectSchema(schema: string) {
    try {
      const directory = path.join(__dirname, '..', '..', 'migrations_projects');
      await this.connection
        .withUserParams({ schema })
        .schema.createSchemaIfNotExists(schema);

      await this.connection.withUserParams({ schema }).migrate.latest({
        schemaName: schema,
        directory,
        loadExtensions: process.env.NODE_ENV === 'test' ? ['.ts'] : ['.js'],
      });

      return true;
    } catch (error) {
      throw new InternalServerErrorException({
        message: 'error while creating schema',
        input: { schema },
        error: {
          message: error.message,
          stack: error.stack,
        },
      });
    }
  }

  async removeProjectDatabase(id: number) {
    const [project] = await this.connection<Project>(
      constants.database.tables.main.projects,
    ).where({ id });

    if (!project) return false;

    try {
      await this.database.connection.raw(
        `DROP SCHEMA IF EXISTS ${project.physical_name}`,
      );
    } catch (err) {
      return false;
    }
    return true;
  }
}
