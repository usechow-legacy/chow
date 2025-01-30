import { Test } from "@nestjs/testing";
import { SectionsRepository } from "./sections.repository";
import { REQUEST } from "@nestjs/core";
import { DatabaseService } from "src/database/database.service";
import { Connection } from "src/database/connection";
import { ConfigService } from "@nestjs/config";
import { connection } from "test/global";
import { EntityTypesEnum, SectionRaw } from "@chow/shared";

describe("SectionsRepository", () => {
  const schema = "sections_test";
  let repository: SectionsRepository;

  beforeEach(async () => {
    const module = await Test.createTestingModule({
      providers: [
        SectionsRepository,
        {
          provide: REQUEST,
          useValue: {
            project: { physical_name: schema },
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

    repository = await module.resolve<SectionsRepository>(SectionsRepository);
    const database = module.get<DatabaseService>(DatabaseService);

    await database.createProjectSchema(schema);
  });

  it("should be defined", async () => {
    expect(repository).toBeDefined();
  });

  describe("readOneById", () => {
    it("should return null", async () => {
      const entity = await repository.readOneById(999);
      expect(entity).toBeNull();
    });

    it("should return successfully a section", async () => {
      const [section] = (await connection
        .withSchema(schema)
        .insert({
          logical_name: "Find one test",
          physical_name: "find_one_test",
          entity_type: EntityTypesEnum.PAGES,
        })
        .into("sections")
        .returning("*")) as Array<SectionRaw>;

      const entity = await repository.readOneById(section.id);
      expect(entity).toEqual({
        id: section.id,
        logicalName: section.logical_name,
        physicalName: section.physical_name,
        entityType: section.entity_type,
        entities: null,
        createdAt: section.created_at,
        updatedAt: section.updated_at,
      });
    });
  });
});
