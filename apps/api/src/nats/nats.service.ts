import { Injectable, OnModuleDestroy, OnModuleInit } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { connect, NatsConnection, StringCodec } from "nats";
import { InjectPinoLogger, PinoLogger } from "nestjs-pino";

@Injectable()
export class NatsService implements OnModuleInit, OnModuleDestroy {
  private connection: NatsConnection;
  private stringCodec = StringCodec();

  constructor(
    private readonly configService: ConfigService,
    @InjectPinoLogger(NatsService.name)
    private readonly logger: PinoLogger,
  ) {}

  async onModuleInit() {
    const natsUrl = this.configService.getOrThrow("nats.url");
    this.connection = await connect({
      servers: natsUrl,
    });
    this.logger.info(
      { serverUrl: natsUrl, clientId: this.connection.info?.client_id },
      "Successfully connected to NATS server",
    );
  }

  async emit<T = unknown>(topic: string, payload: T) {
    if (!this.connection) {
      this.logger.error(
        "Connection to NATS server not found - cannot emit message",
      );
      throw new Error("NATS connection not found");
    }
    const data = this.stringCodec.encode(JSON.stringify(payload));
    this.connection.publish(topic, data);
  }

  async onModuleDestroy() {
    await this.connection?.drain();
    await this.connection?.close();
    this.logger.info(
      { clientId: this.connection?.info?.client_id },
      "Connection to NATS server closed successfully",
    );
  }
}
