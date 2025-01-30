import {
  BadRequestException,
  ConflictException,
  forwardRef,
  Inject,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { CreateEntityDto } from "./dto/create-entity.dto";
import { UpdateEntityDto } from "./dto/update-entity.dto";
import { EntitiesRepository } from "./entities.repository";
import { Entity } from "./entities/entity.entity";
import { FieldsService } from "src/fields/fields.service";
import { Entity as EntityShared } from "@chow/shared";

@Injectable()
export class EntitiesService {
  constructor(
    private readonly repository: EntitiesRepository,
    @Inject(forwardRef(() => FieldsService)) private readonly fieldsService: FieldsService
  ) {}

  async create(input: CreateEntityDto): Promise<Entity> {
    if (input.section) {
      const section = await this.repository.getSection(input.section);

      if (!section) {
        throw new NotFoundException({ message: "Section not found", input });
      }
    }

    const entity = await this.repository.readEntityByPhysicalName(
      input.physical_name
    );
    if (entity) {
      throw new ConflictException({ message: "Entity already exists", input });
    }

    return this.repository.createTable(input);
  }

  async findAll(): Promise<Array<Entity>> {
    return this.repository.readEntities();
  }

  async findAllBySection(id: number): Promise<Array<EntityShared>> {
    return this.repository.readEntitiesBySection(id);
  }

  async findOne(name: string): Promise<Entity> {
    const entity = await this.repository.readEntityByPhysicalName(name);
    if (!entity) {
      throw new NotFoundException({
        message: "Entity not found",
        physical_name: name,
      });
    }

    return entity;
  }

  async update(name: string, input: UpdateEntityDto): Promise<Entity> {
    const data = Object.fromEntries(
      Object.entries(input).filter(([_, value]) => value !== null) // eslint-disable-line @typescript-eslint/no-unused-vars
    );
    if (Object.keys(data).length === 0) {
      throw new BadRequestException({ message: "Empty update data", input });
    }

    if (input.section) {
      const section = await this.repository.getSection(input.section);

      if (!section) {
        throw new NotFoundException({ message: "Section not found", input });
      }
    }
    await this.findOne(name);

    return this.repository.updateEntity(name, data);
  }

  async remove(name: string): Promise<Entity> {
    const entity = await this.findOne(name);

    // Get entity fields and remove them (so relation fields are removed correctly)
    const fields = await this.fieldsService.findAll(entity.physicalName);

    for (const field of fields)
      await this.fieldsService.remove(entity.physicalName, field.physicalName);

    return this.repository.removeEntityByName(name);
  }
}
