import { ConfigService } from "@nestjs/config";
import { Test } from "@nestjs/testing";
import { Connection } from "src/database/connection";
import { DatabaseService } from "src/database/database.service";
import { connection } from "test/global";
import { AdminsRepository } from "./admins.repository";
import constants from "src/constants";
import * as bcrypt from "bcrypt";

describe("AdminsRepository", () => {
  let repository: AdminsRepository;
  let database: DatabaseService;

  beforeEach(async () => {
    const module = await Test.createTestingModule({
      providers: [AdminsRepository, DatabaseService, Connection, ConfigService],
    })
      .overrideProvider(Connection)
      .useValue({
        get connection() {
          return connection;
        },
      })
      .compile();

    repository = await module.resolve<AdminsRepository>(AdminsRepository);
    database = module.get<DatabaseService>(DatabaseService);
  });

  it("should be defined", async () => {
    expect(repository).toBeDefined();
  });

  beforeEach(async () => {
    const admins = [
      {
        id: 1,
        firstname: "First",
        lastname: "Admin",
        email: "first@admin.com",
        verified: true,
        hash: await bcrypt.hash("first_admin", 12),
      },
      {
        id: 2,
        firstname: "Second",
        lastname: "Admin",
        email: "second@admin.com",
        verified: true,
        hash: await bcrypt.hash("second_admin", 12),
      },
      {
        id: 3,
        firstname: "Third",
        lastname: "Admin",
        email: "third@admin.com",
        verified: true,
        hash: await bcrypt.hash("third_admin", 12),
      },
    ];

    await database
      .connection(constants.database.tables.main.admins)
      .insert(admins);
  });

  afterEach(async () => {
    await database.connection(constants.database.tables.main.admins).del();
  });

  describe("verifyCurrentPassword", () => {
    it("should not find admin and return false", async () => {
      const isVerified = await repository.verifyCurrentPassword(999, "");

      expect(isVerified).toEqual(false);
    });

    it("should not verify pasword and return false", async () => {
      const isVerified = await repository.verifyCurrentPassword(
        1,
        "wrong_password",
      );
      expect(isVerified).toEqual(false);
    });

    it("should verify pasword and return true", async () => {
      const isVerified = await repository.verifyCurrentPassword(
        1,
        "first_admin",
      );
      expect(isVerified).toEqual(true);
    });
  });

  describe("saveNewPassword", () => {
    it("should not find admin and return false", async () => {
      const result = await repository.saveNewPassword(999, "password");
      expect(result).toEqual(false);
    });

    it("should update admins hash and return true", async () => {
      const result = await repository.saveNewPassword(1, "password");
      const isVerified = await repository.verifyCurrentPassword(1, "password");
      expect(result).toEqual(true);
      expect(isVerified).toEqual(true);
    });
  });
});
