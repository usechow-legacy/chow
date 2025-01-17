import { Module } from "@nestjs/common";
import { SectionsController } from "./sections.controller";
import { SectionsService } from "./sections.service";
import { DatabaseModule } from "src/database/database.module";
import { SectionsRepository } from "./sections.repository";

@Module({
  imports: [DatabaseModule],
  controllers: [SectionsController],
  providers: [SectionsService, SectionsRepository],
})
export class SectionsModule {}
