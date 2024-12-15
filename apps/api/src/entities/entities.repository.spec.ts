import { Test } from '@nestjs/testing';
import { EntitiesRepository } from './entities.repository';
import { DatabaseService } from 'src/database/database.service';
import { ConfigService } from '@nestjs/config';
import { REQUEST } from '@nestjs/core';
import { Connection } from 'src/database/connection';
import { connection } from 'test/global';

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

  describe('readEntityByPhysicalName', () => {
    it('should return null', async () => {
      const entity = await repository.readEntityByPhysicalName('test_entity');
      expect(entity).toBeNull();
    });
  });
});
