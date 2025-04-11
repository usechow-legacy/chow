import { Module } from "@nestjs/common";
import { ContentService } from "./content.service";
import { ContentController } from "./content.controller";
import { ModelsModule } from "src/models/models.module";
import { EntitiesModule } from "src/entities/entities.module";
import { ContentRepository } from "./content.repository";
import { FieldsModule } from "src/fields/fields.module";

@Module({
  imports: [ModelsModule, EntitiesModule, FieldsModule],
  controllers: [ContentController],
  providers: [ContentService, ContentRepository],
})
export class ContentModule {}
