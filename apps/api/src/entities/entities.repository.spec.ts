import { Test } from '@nestjs/testing';
import { GenericContainer, StartedTestContainer } from 'testcontainers';
import { EntitiesRepository } from './entities.repository';
import { DatabaseService } from 'src/database/database.service';
import { ConfigService } from '@nestjs/config';
import { Knex, knex } from 'knex';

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
  });

  afterAll(async () => {
    await database.destroy();
    await container.stop();
  });

  beforeEach(async () => {
    const module = await Test.createTestingModule({
      providers: [EntitiesRepository, DatabaseService, ConfigService],
    }).compile();

    repository = await module.resolve<EntitiesRepository>(EntitiesRepository);
  });

  it('should be defined', async () => {
    expect(repository).toBeDefined();
  });
});
