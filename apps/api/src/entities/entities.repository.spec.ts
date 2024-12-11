import { Test } from '@nestjs/testing';
import { GenericContainer, StartedTestContainer } from 'testcontainers';
import { EntitiesRepository } from './entities.repository';
import { DatabaseService } from 'src/database/database.service';
import { ConfigService } from '@nestjs/config';
import { Knex, knex } from 'knex';
import { REQUEST } from '@nestjs/core';
import { Connection } from 'src/database/connection';

describe('EntitiesRepository', () => {
  let container: StartedTestContainer;
  let repository: EntitiesRepository;
  let connection: Knex;

  beforeAll(async () => {
    container = await new GenericContainer('postgres:14.4-alpine3.16')
      .withExposedPorts(5432)
      .withEnvironment({ POSTGRES_USER: 'test' })
      .withEnvironment({ POSTGRES_PASSWORD: 'test' })
      .withEnvironment({ POSTGRES_DB: 'postgres' })
      .start();

    connection = knex({
      client: 'pg',
      connection: {
        host: 'localhost',
        port: container.getMappedPort(5432),
        user: 'test',
        password: 'test',
        database: 'postgres',
      },
      pool: { min: 0, max: 7 },
      migrations: {
        extension: 'ts',
      },
    });

    await connection.migrate.latest();
  });

  afterAll(async () => {
    await connection.destroy();
    await container.stop();
  });

  beforeEach(async () => {
    const module = await Test.createTestingModule({
      providers: [
        EntitiesRepository,
        {
          provide: REQUEST,
          useValue: {
            project: { physical_name: 'test' },
            params: { entity_type: 'models' },
          },
        },
        DatabaseService,
        Connection,
        ConfigService,
      ],
    })
      .overrideProvider(Connection)
      .useValue({
        get connection() {
          return connection;
        },
      })
      .compile();

    repository = await module.resolve<EntitiesRepository>(EntitiesRepository);
    const database = module.get<DatabaseService>(DatabaseService);

    await database.createProjectSchema('test');
  });

  it('should be defined', async () => {
    expect(repository).toBeDefined();
  });

  describe('readEntityByPhysicalName', () => {
    it('should return an entity', async () => {
      console.log(
        await connection.raw(
          'select schema_name from information_schema.schemata;',
        ),
      );
      // const entity = await repository.readEntityByPhysicalName('test_entity');
      // console.log(entity);
    });
  });
});
