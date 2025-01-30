import { Module } from "@nestjs/common";
import { SectionsController } from "./sections.controller";
import { SectionsService } from "./sections.service";
import { DatabaseModule } from "src/database/database.module";
import { SectionsRepository } from "./sections.repository";
import { EntitiesModule } from "src/entities/entities.module";

@Module({
  imports: [DatabaseModule, EntitiesModule],
  controllers: [SectionsController],
  providers: [SectionsService, SectionsRepository],
})
export class SectionsModule {}
