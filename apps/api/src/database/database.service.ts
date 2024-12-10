import {
  Injectable,
  InternalServerErrorException,
  OnModuleDestroy,
  OnModuleInit,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import knex, { Knex } from 'knex';
import { isEqual } from 'lodash';
import constants from 'src/constants';
import { Project } from 'src/projects/entities/project.entity';
import path from 'path';

@Injectable()
export class DatabaseService implements OnModuleInit, OnModuleDestroy {
  private _connection: Knex;

  constructor(private readonly configService: ConfigService) { }

  get connection(): Knex {
    return this._connection;
  }

  /**
   * Start the connection with main and apply all migrations.
   */
  async onModuleInit() {
    this._connection = knex({
      client: 'pg',
      connection: this._getMainConfig(),

      pool: { min: 0, max: 7 },
    });

    const projects: Project[] = await this._connection(
      constants.database.tables.main.projects,
    ).select('*');

    projects.forEach(async (project) => {
      await this.createProjectSchema(project.physical_name);
    });
  }

  onModuleDestroy() {
    this._connection.destroy();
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
        loadExtensions: ['.js'],
      });

      return true;
    } catch (error) {
      throw new InternalServerErrorException({
        message: 'Error while creating schema',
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
      await this._connection.raw(
        `DROP SCHEMA IF EXISTS ${project.physical_name}`,
      );
    } catch (err) {
      return false;
    }
    return true;
  }

  _getMainConfig = (): any => {
    const connectionConfig = {};

    console.log(
      `Try to connect to database: ${this.configService.get<string>('database.host')}`,
    );

    connectionConfig['host'] = this.configService.get<string>('database.host');
    connectionConfig['user'] = this.configService.get<string>('database.user');
    connectionConfig['password'] =
      this.configService.get<string>('database.password');
    connectionConfig['database'] =
      this.configService.get<string>('database.name');

    if (
      isEqual(this.configService.get<string>('env'), 'production') ||
      isEqual(this.configService.get<string>('env'), 'staging')
    ) {
      connectionConfig['ssl'] = {
        ca: this.configService.get<string>('database.certificate'),
      };
    }

    return connectionConfig;
  };
}
