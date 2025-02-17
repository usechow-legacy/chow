import { Injectable, OnModuleDestroy, OnModuleInit } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import knex, { Knex } from "knex";

@Injectable()
export class Connection implements OnModuleInit, OnModuleDestroy {
  private _connection: Knex;

  constructor(private readonly configService: ConfigService) {}

  get connection(): Knex {
    if (!this._connection) {
      throw new Error("Connection not found", {});
    }

    return this._connection;
  }

  async onModuleInit() {
    try {
      console.log(
        `Connecting to database: ${this.configService.get<string>("database.host")}`,
      );

      this._connection = knex({
        client: "pg",
        connection: this._getMainConfig(),

        pool: { min: 0, max: 7 },
      });

      console.log("Connected successfully to database.");
    } catch (error) {
      throw new Error("Failed to connect to database", {
        cause: error.message,
      });
    }
  }

  onModuleDestroy() {
    this._connection.destroy();
  }

  _getMainConfig = (): any => {
    const connectionConfig = {};

    connectionConfig["host"] = this.configService.get<string>("database.host");
    connectionConfig["user"] = this.configService.get<string>("database.user");
    connectionConfig["password"] =
      this.configService.get<string>("database.password");
    connectionConfig["database"] =
      this.configService.get<string>("database.name");

    if (
      this.configService.get<string>("env") === "production" ||
      this.configService.get<string>("env") === "staging"
    ) {
      connectionConfig["ssl"] = {
        ca: this.configService.get<string>("database.certificate"),
      };
    }

    console.log(connectionConfig);

    return connectionConfig;
  };
}
