import { Admin, AdminEntity } from "@chow/shared";
import { Injectable } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { PassportStrategy } from "@nestjs/passport";
import { ExtractJwt, Strategy } from "passport-jwt";
import constants from "../../constants";
import { DatabaseService } from "../../database/database.service";
import { Payload } from "../dto";

@Injectable()
export class AtStrategy extends PassportStrategy(Strategy, "jwt-at") {
  constructor(
    readonly configService: ConfigService,
    private readonly database: DatabaseService,
  ) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      secretOrKey: configService.get<string>("jwt.at.secret"),
    });
  }

  async validate(payload: Payload): Promise<Admin> {
    const [result] = await this.database
      .connection()
      .select(
        "id",
        "firstname",
        "lastname",
        "email",
        "verified",
        "updated_at",
        "created_at",
      )
      .from(constants.database.tables.main.admins)
      .where({ id: payload.sub });
    if (!result) return null;
    const admin = AdminEntity.fromRaw({
      ...result,
      client_id: payload.client_id,
    });

    return admin;
  }
}
