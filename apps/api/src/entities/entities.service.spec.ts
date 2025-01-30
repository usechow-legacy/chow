import { Test, TestingModule } from '@nestjs/testing';
import { EntitiesService } from './entities.service';
import { EntitiesRepository } from './entities.repository';
import { DatabaseService } from 'src/database/database.service';
import { ConfigService } from '@nestjs/config';
import { ConflictException, forwardRef, NotFoundException } from '@nestjs/common';
import { Connection } from 'src/database/connection';
import { FieldsModule } from 'src/fields/fields.module';
import { FieldsService } from 'src/fields/fields.service';
import { find, remove } from 'lodash';

describe('EntitiesService', () => {
  let service: EntitiesService;
  let repository: EntitiesRepository;
  let module: TestingModule;

  beforeEach(async () => {
    module = await Test.createTestingModule({
      providers: [
        EntitiesService,
        DatabaseService,
        Connection,
        ConfigService,
        EntitiesRepository,
        {
          provide: FieldsService,
          useValue: {
            findAll: async () => [],
            remove: async () => {},
          }
        }
      ],
    })
      .overrideProvider(EntitiesRepository)
      .useValue({
        getSection: async () => {},
        readEntityByPhysicalName: async () => {},
        createTable: async () => {},
      })
      .compile();

    service = module.get<EntitiesService>(EntitiesService);
    repository = await module.resolve<EntitiesRepository>(EntitiesRepository);
  });

  it('should be defined', async () => {
    expect(service).toBeDefined();
    expect(repository).toBeDefined();
    repository.getSection(0);
  });

  describe('create', () => {
    it('should trow section not found', async () => {
      const input = { logical_name: '', physical_name: '', section: 1 };
      jest.spyOn(repository, 'getSection').mockImplementation(async () => null);

      expect(service.create(input)).rejects.toThrowError(
        new NotFoundException({ message: 'Section not found', input }),
      );
    });

    it('should throw entity already exists', async () => {
      const input = { logical_name: '', physical_name: '' };
      jest.spyOn(repository, 'readEntityByPhysicalName').mockResolvedValue({
        id: 0,
        logicalName: '',
        physicalName: '',
        description: '',
        section: 0,
        entityType: 'models',
        fields: [],
        createdAt: '',
        updatedAt: '',
      });

      expect(service.create(input)).rejects.toThrowError(
        new ConflictException({ message: 'Entity already exists', input }),
      );
    });

    it('should create entity', async () => {
      const input = { logical_name: '', physical_name: '' };
      jest.spyOn(repository, 'createTable').mockResolvedValue({
        id: 0,
        logicalName: '',
        physicalName: '',
        description: '',
        section: 0,
        entityType: 'models',
        fields: [],
        createdAt: '',
        updatedAt: '',
      });

      service.create(input);
    });
  });
});
