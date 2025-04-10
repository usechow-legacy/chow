import { Test, TestingModule } from "@nestjs/testing";
import { AdminsService } from "./admins.service";
import { DatabaseService } from "src/database/database.service";
import { ConfigService } from "@nestjs/config";
import { AdminsRepository } from "./admins.repository";
import { MailService } from "src/mail/mail.service";
import { Connection } from "src/database/connection";
import { UpdatePasswordDto } from "./dto/update-password.dto";
import { UnauthorizedException } from "@nestjs/common";

describe("AdminsService", () => {
  let repository: AdminsRepository;
  let service: AdminsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AdminsService,
        AdminsRepository,
        DatabaseService,
        Connection,
        ConfigService,
        MailService,
      ],
    }).compile();

    repository = module.get<AdminsRepository>(AdminsRepository);
    service = module.get<AdminsService>(AdminsService);
  });

  it("should be defined", () => {
    expect(service).toBeDefined();
  });

  describe("updatePassword", () => {
    it("should throw UnauthorizedException error", async () => {
      jest
        .spyOn(repository, "verifyCurrentPassword")
        .mockResolvedValueOnce(false);

      const input: UpdatePasswordDto = {
        current_password: "current_password",
        new_password: "new_password",
      };

      expect(async () => {
        await service.updatePassword(1, input);
      }).rejects.toThrow(UnauthorizedException);
    });

    it("should update password successfully", async () => {
      jest
        .spyOn(repository, "verifyCurrentPassword")
        .mockResolvedValueOnce(true);
      jest.spyOn(repository, "saveNewPassword").mockResolvedValueOnce(true);

      const input: UpdatePasswordDto = {
        current_password: "current_password",
        new_password: "new_password",
      };

      expect(await service.updatePassword(1, input)).toEqual(true);
    });
  });
});
