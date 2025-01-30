import { forwardRef, Module } from '@nestjs/common';
import { EntitiesService } from './entities.service';
import { EntitiesController } from './entities.controller';
import { EntitiesRepository } from './entities.repository';
import { FieldsModule } from 'src/fields/fields.module';

@Module({
  controllers: [EntitiesController],
  providers: [EntitiesService, EntitiesRepository],
  exports: [EntitiesService, EntitiesRepository],
  imports: [forwardRef(() => FieldsModule)],
})
export class EntitiesModule {}
