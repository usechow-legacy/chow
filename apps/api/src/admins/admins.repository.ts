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
    const result = await this.database
      .connection(constants.database.tables.main.admins)
      .select("hash")
      .where({ id: adminId })
      .first();

    if (!result) {
      return false;
    }
    const { hash: currentHash } = result;

    return bcrypt.compare(password, currentHash);
  }

  async saveNewPassword(adminId: number, password: string): Promise<boolean> {
    const hash = await bcrypt.hash(password, 12);

    const admin = await this.database
      .connection(constants.database.tables.main.admins)
      .update("hash", hash)
      .where({ id: adminId })
      .returning("*");

    if (!admin || admin.length < 1) {
      return false;
    }

    return true;
  }
}
