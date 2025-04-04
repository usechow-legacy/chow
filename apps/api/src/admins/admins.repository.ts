import { Injectable } from "@nestjs/common";
import { DatabaseService } from "src/database/database.service";

@Injectable()
export class AdminsRepository {
  constructor(private readonly database: DatabaseService) {}

  async verifyCurrentPassword(password: string): Promise<void> {
    console.log(password);
  }
}
