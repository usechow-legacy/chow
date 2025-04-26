import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
  UseGuards,
} from "@nestjs/common";
import { ApiForbiddenResponse, ApiHeader, ApiTags } from "@nestjs/swagger";
import { MetricsRequestGuard } from "src/metrics/guards";
import { ProjectGuard } from "src/projects/guards/";
import { ApiKeyGuard } from "src/settings/guards";
import { ContentQueryDecorator } from "src/utils/content-query.decorator";
import {
  ProjectDecorator,
  type ProjectDecoratorType,
} from "src/utils/project.decorator";
import { ContentService } from "./content.service";
import { EntityTypeGuard } from "src/entities/guards/entity-type.guard";
import { ExcludeEntityType } from "src/utils/entity.decorator";

@ApiTags("content/:entity_type")
@ApiHeader({ name: "x-api-key", description: "API Key for authentication" })
@ApiForbiddenResponse({ description: "Forbidden" })
@UseGuards(EntityTypeGuard)
@Controller("content/:entity_type")
export class ContentController {
  constructor(private readonly contentService: ContentService) {}

  @Get(":entity/relation/:field")
  @UseGuards(ApiKeyGuard, ProjectGuard)
  @ExcludeEntityType("pages")
  findAllByRelationId(
    @ProjectDecorator() { project }: ProjectDecoratorType,
    @Param("entity") entity: string,
    @Param("field") field: string,
    @Query("query") query: string,
    @ContentQueryDecorator() { pagination, sorts, populates },
  ) {
    return this.contentService.findByRelationFieldName(
      project,
      entity,
      field,
      pagination,
      sorts,
      populates,
      query,
    );
  }

  @Get(":entity")
  @UseGuards(ApiKeyGuard, ProjectGuard, MetricsRequestGuard)
  @ExcludeEntityType("pages")
  findAll(
    @Param("entity") entity: string,
    @ProjectDecorator() { project }: ProjectDecoratorType,
    @ContentQueryDecorator() { pagination, sorts, populates, filters },
  ) {
    if (!entity) {
      throw new BadRequestException({
        message: "Entity name must me present in params.",
      });
    }

    return this.contentService.findAll(
      project,
      entity,
      pagination,
      sorts,
      populates,
      filters,
    );
  }

  @Get(":entity/:id")
  @UseGuards(ApiKeyGuard, ProjectGuard, MetricsRequestGuard)
  findOne(
    @ProjectDecorator() { project }: ProjectDecoratorType,
    @Param("entity") entity: string,
    @Param("id") id: number,
  ) {
    if (!entity) {
      throw new BadRequestException({
        message: "Entity name must me present in params.",
      });
    }

    return this.contentService.findOne(project.physical_name, entity, id);
  }

  @Post(":entity")
  @UseGuards(ApiKeyGuard, ProjectGuard, MetricsRequestGuard)
  @ExcludeEntityType("pages")
  create(
    @ProjectDecorator() { project }: ProjectDecoratorType,
    @Param("entity") entity: string,
    @Body() createContentDto: Record<string, unknown>,
  ) {
    if (!entity) {
      throw new BadRequestException({
        message: "Entity name must me present in params.",
      });
    }

    return this.contentService.create(project, entity, createContentDto);
  }

  @Patch(":entity/:id")
  @UseGuards(ApiKeyGuard, ProjectGuard, MetricsRequestGuard)
  update(
    @ProjectDecorator() { project }: ProjectDecoratorType,
    @Param("entity") entity: string,
    @Param("id") id: number,
    @Body() updateContentDto: Record<string, unknown>,
  ) {
    if (!entity) {
      throw new BadRequestException({
        message: "Entity name must me present in params.",
      });
    }

    return this.contentService.update(
      project.physical_name,
      entity,
      id,
      updateContentDto,
    );
  }

  @Delete(":entity/:id")
  @UseGuards(ApiKeyGuard, ProjectGuard, MetricsRequestGuard)
  @ExcludeEntityType("pages")
  remove(@Param("entity") entity: string, @Param("id") id: number) {
    return this.contentService.remove(entity, id);
  }
}
