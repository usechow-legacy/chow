import { Field } from "@chow/shared";
import {
  BadRequestException,
  ConflictException,
  forwardRef,
  Inject,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { EntitiesService } from "src/entities/entities.service";
import { CreateFieldDto } from "./dto/create-field.dto";
import { UpdateFieldDto } from "./dto/update-field.dto";
import { FieldsRepository } from "./fields.repository";

@Injectable()
export class FieldsService {
  constructor(
    private readonly repository: FieldsRepository,
    @Inject(forwardRef(() => EntitiesService))
    private readonly entities: EntitiesService,
  ) {}

  async create(entityName: string, input: CreateFieldDto): Promise<Field> {
    const entity = await this.entities.findOne(entityName);
    const field = await this.repository.readFieldByName(
      entity,
      input.physical_name,
    );
    if (field) {
      throw new ConflictException({
        message: `Field '${field.physicalName}' already exists in model '${entity.physicalName}'`,
      });
    }

    input = Object.fromEntries(
      Object.entries(input).filter(
        ([key, value]) =>
          value !== undefined &&
          (key != "source_field" || typeof value !== "object"),
      ),
    ) as CreateFieldDto;

    return this.repository.createField(entity, input);
  }

  async findAll(entityName: string): Promise<Array<Field>> {
    const entity = await this.entities.findOne(entityName);

    return this.repository.readFields(entity);
  }

  async findOne(entityName: string, name: string): Promise<Field> {
    const entity = await this.entities.findOne(entityName);
    const field = await this.repository.readFieldByName(entity, name);
    if (!field) {
      throw new NotFoundException({ message: "Field not found" });
    }

    return field;
  }

  async findOneById(id: number): Promise<Field> {
    const field = await this.repository.readFieldById(id);
    if (!field) {
      throw new NotFoundException({ message: "Field not found" });
    }

    return field;
  }

  async update(
    entityName: string,
    name: string,
    input: UpdateFieldDto,
  ): Promise<Field> {
    const data = Object.fromEntries(
      Object.entries(input).filter(([_, value]) => value !== null), // eslint-disable-line @typescript-eslint/no-unused-vars
    );
    if (Object.keys(data).length === 0) {
      throw new BadRequestException({ message: "Empty update data", input });
    }

    const entity = await this.entities.findOne(entityName);
    const field = await this.repository.updateField(entity, name, input);
    if (!field) {
      throw new NotFoundException({
        message: "Field not found.",
        entity,
        input,
      });
    }

    return field;
  }

  async remove(entityName: string, name: string): Promise<Field> {
    const entity = await this.entities.findOne(entityName);
    const field = await this.repository.removeField(entity, name);

    return field;
  }
}
