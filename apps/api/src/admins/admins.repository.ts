import { Injectable } from "@nestjs/common";
import * as bcrypt from "bcrypt";
import constants from "src/constants";
import { DatabaseService } from "src/database/database.service";

@Injectable()
export class AdminsRepository {
  constructor(private readonly database: DatabaseService) {}

  async verifyCurrentPassword(
    adminId: number,
    password: string,
  ): Promise<boolean> {
    const { hash: currentHash } = await this.database
      .connection(constants.database.tables.main.admins)
      .select("hash")
      .where({ id: adminId })
      .first();

    return bcrypt.compare(password, currentHash);
  }

  async saveNewPassword(adminId: number, password: string): Promise<void> {
    const hash = await bcrypt.hash(password, 12);

    await this.database
      .connection(constants.database.tables.main.admins)
      .update("hash", hash)
      .where({ id: adminId })
      .returning("*");
  }
}
