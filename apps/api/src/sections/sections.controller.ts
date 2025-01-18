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
import { AtGuard } from "src/auth/guards";
import { CreateSectionDto } from "./dto/index";
import { SectionsService } from "./sections.service";
import { UpdateSectionDto } from "./dto/update-section.dto";
import {
  ProjectDecorator,
  type ProjectDecoratorType,
} from "src/utils/project.decorator";
import { ProjectGuard } from "src/projects/guards";
import {
  EntityTypes,
  EntityTypesEnum,
  SectionEntity,
  SectionRaw,
} from "@repo/shared";

@Controller(":project/sections")
export class SectionsController {
  constructor(private readonly sectionService: SectionsService) {}

  @Get(":id")
  @UseGuards(AtGuard, ProjectGuard)
  async findOne(@Param("id") id: string): Promise<SectionRaw> {
    const section = await this.sectionService.findOne(Number(id));
    return SectionEntity.toRaw(section);
  }

  @Get()
  @UseGuards(AtGuard, ProjectGuard)
  async findAll(
    @Query() params: { entity_type?: EntityTypes },
  ): Promise<Array<SectionRaw>> {
    const entityType = params.entity_type;
    if (
      entityType &&
      entityType !== EntityTypesEnum.MODELS &&
      entityType !== EntityTypesEnum.PAGES
    ) {
      throw new BadRequestException({
        message: `Entity type not valid, type must be "${EntityTypesEnum.MODELS}" or "${EntityTypesEnum.PAGES}".`,
        entity_type: entityType,
      });
    }

    const sections = await this.sectionService.findAll(entityType);
    return sections.map((section) => SectionEntity.toRaw(section));
  }

  //
  // @Post()
  // @UseGuards(AtGuard, ProjectGuard)
  // create(
  //   @ProjectDecorator() { project }: ProjectDecoratorType,
  //   @Body() createSectionDto: CreateSectionDto,
  // ) {
  //   return this.sectionService.create(project, createSectionDto);
  // }
  //
  // @Patch(':id')
  // @UseGuards(AtGuard, ProjectGuard)
  // update(
  //   @ProjectDecorator() { project }: ProjectDecoratorType,
  //   @Param('id') id: number,
  //   @Body() updateSectionDto: UpdateSectionDto,
  // ) {
  //   return this.sectionService.update(project, id, updateSectionDto);
  // }
  //
  // @Delete(':id')
  // @UseGuards(AtGuard, ProjectGuard)
  // remove(
  //   @ProjectDecorator() { project }: ProjectDecoratorType,
  //   @Param('id') sectionId: number,
  // ) {
  //   return this.sectionService.remove(project, sectionId);
  // }
}
