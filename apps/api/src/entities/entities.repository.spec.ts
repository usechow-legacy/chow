import { Test } from '@nestjs/testing';
import { EntitiesRepository } from './entities.repository';
import { DatabaseService } from 'src/database/database.service';
import { ConfigService } from '@nestjs/config';

describe('EntitiesRepository', () => {
  let repository: EntitiesRepository;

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
