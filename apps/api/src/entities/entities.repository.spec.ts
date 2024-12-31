import { Test } from '@nestjs/testing';
import { EntitiesRepository } from './entities.repository';
import { DatabaseService } from 'src/database/database.service';
import { ConfigService } from '@nestjs/config';
import { REQUEST } from '@nestjs/core';
import { Connection } from 'src/database/connection';
import { connection } from 'test/global';
import { getTableName } from './entities/entity.entity';

describe('EntitiesRepository', () => {
  let repository: EntitiesRepository;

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

  describe('createTable', () => {
    it('should create model table successfully', async () => {
      const input = {
        logical_name: 'Create entity',
        physical_name: 'create_entity',
        description: 'Create entity description',
        section: null,
      };

      const entity = await repository.createTable(input);
      const entityTable = await connection
        .from('information_schema.tables')
        .select('table_name as table')
        .where('table_schema', 'test')
        .where('table_name', getTableName('create_entity', 'models'))
        .first();

      expect(entity).toBeDefined();
      expect(entity).toStrictEqual({
        id: 1,
        logicalName: 'Create entity',
        physicalName: 'create_entity',
        description: 'Create entity description',
        section: null,
        entityType: 'models',
        fields: [],
        createdAt: entity.createdAt,
        updatedAt: entity.updatedAt,
      });
      expect(entityTable).toStrictEqual({
        table: getTableName('create_entity', 'models'),
      });
    });
  });

  describe('readEntityByPhysicalName', () => {
    it('should return null', async () => {
      const entity = await repository.readEntityByPhysicalName('test_entity');
      expect(entity).toBeNull();
    });

    it('should find the created entity', async () => {
      const input = {
        logical_name: 'Read entity',
        physical_name: 'read_entity_by_physical_name',
        description: 'Read entity by physical name',
        section: null,
      };

      const entity = await repository.createTable(input);
      const foundEntity = await repository.readEntityByPhysicalName(
        entity.physicalName,
      );

      expect(foundEntity).toStrictEqual(entity);
    });
  });
});
