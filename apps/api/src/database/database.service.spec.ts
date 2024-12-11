import { ConfigService } from '@nestjs/config';
import { Test, TestingModule } from '@nestjs/testing';
import { DatabaseService } from './database.service';
import { GenericContainer, StartedTestContainer } from 'testcontainers';
import knex, { Knex } from 'knex';

describe('DatabaseService', () => {
  let container: StartedTestContainer;
  let service: DatabaseService;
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
  });

  afterAll(async () => {
    await database.destroy();
    await container.stop();
  });

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [DatabaseService, ConfigService],
    }).compile();

    service = module.get<DatabaseService>(DatabaseService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  // describe('createProjectSchema', () => {
  //   it('should check if path.join is called correctly', async () => {
  //     path.join = jest.fn();
  //     await service.createProjectSchema('test');
  //   });
  // });
});
