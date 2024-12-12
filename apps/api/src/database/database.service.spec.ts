import { ConfigService } from '@nestjs/config';
import { Test, TestingModule } from '@nestjs/testing';
import { DatabaseService } from './database.service';
import { Connection } from './connection';
import path from 'path';
import { connection } from 'test/global';

describe('DatabaseService', () => {
  const testSchema = 'test';
  let service: DatabaseService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [Connection, DatabaseService, ConfigService],
    })
      .overrideProvider(Connection)
      .useValue({
        get connection() {
          return connection;
        },
      })
      .compile();

    service = module.get<DatabaseService>(DatabaseService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('createProjectSchema', () => {
    it('should create schema correctly', async () => {
      expect(
        await connection
          .from('information_schema.schemata')
          .select('schema_name as schema')
          .where('schema_name', testSchema)
          .first(),
      ).toBeUndefined();

      await service.createProjectSchema(testSchema);

      expect(
        await connection
          .from('information_schema.schemata')
          .select('schema_name as schema')
          .where('schema_name', testSchema)
          .first(),
      ).toEqual({ schema: testSchema });
    });

    it('should check if all tables are created successfully', async () => {
      await service.createProjectSchema(testSchema);
      const tables = await connection
        .from('information_schema.tables')
        .select('table_name as table')
        .where('table_schema', testSchema);

      expect(tables).toHaveLength(11);
      expect(tables.map((item) => item.table).sort()).toEqual(
        [
          'knex_migrations',
          'knex_migrations_lock',
          'media',
          'models',
          'model_fields',
          'pages',
          'page_fields',
          'entities',
          'fields',
          'sections',
          'relations',
        ].sort(),
      );
    });

    it('should check if path.join is called correctly', async () => {
      const pathJoinSpy = jest.spyOn(path, 'join');

      await service.createProjectSchema(testSchema);
      expect(pathJoinSpy).toBeCalled();
      expect(pathJoinSpy).toHaveBeenCalledWith(
        '/Users/Mandeep/dev/usechow/chow/apps/api/src/database',
        '..',
        '..',
        'migrations_projects',
      );
    });
  });
});
