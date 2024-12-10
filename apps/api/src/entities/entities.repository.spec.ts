import { Test } from '@nestjs/testing';
import { GenericContainer, StartedTestContainer } from 'testcontainers';
import { EntitiesRepository } from './entities.repository';
import { DatabaseService } from 'src/database/database.service';
import { ConfigService } from '@nestjs/config';
import { Knex, knex } from 'knex';
import { REQUEST } from '@nestjs/core';

describe('EntitiesRepository', () => {
  let container: StartedTestContainer;
  let repository: EntitiesRepository;
  let database: Knex;

  beforeAll(async () => {
    container = await new GenericContainer('postgres:14.4-alpine3.16')
      .withExposedPorts(5432)
      .withEnvironment({ POSTGRES_USER: 'test' })
      .withEnvironment({ POSTGRES_PASSWORD: 'test' })
      .withEnvironment({ POSTGRES_DB: 'postgres' })
      .start();

    database = knex({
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

    await database.migrate.latest();
    await database.schema.createSchemaIfNotExists('test_schema');
    // await executeMigrationsOnSchema(database, 'test_schema');
    // console.log(
    //   await database
    //     .from('information_schema.tables')
    //     .select('table_name')
    //     .where({ table_schema: 'test_schema' }),
    // );
  });

  afterAll(async () => {
    await database.destroy();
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
        ConfigService,
      ],
    })
      .overrideProvider(DatabaseService)
      .useValue({
        get connection() {
          console.log('connection called');
          return database;
        },
      })
      .compile();

    repository = await module.resolve<EntitiesRepository>(EntitiesRepository);
  });

  it('should be defined', async () => {
    expect(repository).toBeDefined();
  });

  describe('readEntityByPhysicalName', () => {
    it('should return an entity', async () => {
      const entity = await repository.readEntityByPhysicalName('test_entity');
      console.log(entity);
    });
  });
});
