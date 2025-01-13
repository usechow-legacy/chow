import { Test } from "@nestjs/testing";
import { EntitiesRepository } from "./entities.repository";
import { DatabaseService } from "src/database/database.service";
import { ConfigService } from "@nestjs/config";
import { REQUEST } from "@nestjs/core";
import { Connection } from "src/database/connection";
import { connection } from "test/global";
import { CreateEntityDto } from "./dto/create-entity.dto";
import * as utils from "src/lib/utils";
import { EntityTypesEnum } from "@repo/shared";
import { getTableName } from "./entities/entity.entity";

describe("EntitiesRepository", () => {
  let repository: EntitiesRepository;

  beforeEach(async () => {
    const module = await Test.createTestingModule({
      providers: [
        EntitiesRepository,
        {
          provide: REQUEST,
          useValue: {
            project: { physical_name: "test" },
            params: { entity_type: "models" },
          },
        },
        DatabaseService,
        Connection,
        ConfigService,
      ],
    })
      .overrideProvider(Connection)
      .useValue({
        get connection() {
          return connection;
        },
      })
      .compile();

    repository = await module.resolve<EntitiesRepository>(EntitiesRepository);
    const database = module.get<DatabaseService>(DatabaseService);

    await database.createProjectSchema("test");
  });

  it("should be defined", async () => {
    expect(repository).toBeDefined();
  });

  describe("readEntityByPhysicalName", () => {
    it("should return null", async () => {
      const entity = await repository.readEntityByPhysicalName("test_entity");
      expect(entity).toBeNull();
    });
  });

  describe("createEntity", () => {
    it("should create model successfully", async () => {
      const input: CreateEntityDto = {
        logical_name: "Create model",
        physical_name: "create_model",
        description: null,
        section: null,
      };

      const model = await repository.createTable(input);
      const tables: Array<{ table: string }> = await connection
        .from("information_schema.tables")
        .select("table_name as table")
        .where("table_schema", "test");
      const isModelTableCreated = !!tables.find(
        (current) =>
          current.table ===
          getTableName(input.physical_name, EntityTypesEnum.MODELS),
      );

      expect(model).toEqual(
        expect.objectContaining({
          logicalName: input.logical_name,
          physicalName: input.physical_name,
          description: input.description,
          section: input.section,
          entityType: EntityTypesEnum.MODELS,
        }),
      );
      expect(isModelTableCreated).toBeTruthy();
    });
  });

  describe("createEntity", () => {
    it("should create page successfully", async () => {
      jest
        .spyOn(utils, "getEntityTypeFromRequest")
        .mockReturnValue(EntityTypesEnum.PAGES);

      const input: CreateEntityDto = {
        logical_name: "Create page",
        physical_name: "create_page",
        description: null,
        section: null,
      };

      const page = await repository.createTable(input);

      const tables: Array<{ table: string }> = await connection
        .from("information_schema.tables")
        .select("table_name as table")
        .where("table_schema", "test");
      const isPageTableCreated = !!tables.find(
        (current) =>
          current.table ===
          getTableName(input.physical_name, EntityTypesEnum.PAGES),
      );

      expect(page).toEqual(
        expect.objectContaining({
          logicalName: input.logical_name,
          physicalName: input.physical_name,
          description: input.description,
          section: input.section,
          entityType: EntityTypesEnum.PAGES,
        }),
      );
      expect(isPageTableCreated).toBeTruthy();
    });
  });
});
