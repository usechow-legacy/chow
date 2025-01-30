import { forwardRef, Module } from '@nestjs/common';
import { FieldsService } from './fields.service';
import { FieldsController } from './fields.controller';
import { FieldsRepository } from './fields.repository';
import { EntitiesModule } from 'src/entities/entities.module';

@Module({
  controllers: [FieldsController],
  providers: [FieldsService, FieldsRepository],
  exports: [FieldsService, FieldsRepository],
  imports: [forwardRef(() => EntitiesModule)],
})
export class FieldsModule {}
