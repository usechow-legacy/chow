import pino, { Logger } from "pino";

export const logger: Logger =
  process.env["NODE_ENV"] === "production"
    ? // JSON in production
      pino({
        level: "info",
        redact: {
          paths: [
            "email",
            "password",
            "refresh_token",
            "access_token",
            "token",
            "refreshToken",
            "accessToken",
            "refresh_token",
          ],
        },
      })
    : // Pretty print in development
      pino({
        transport: {
          target: "pino-pretty",
          options: {
            colorize: true,
          },
        },
        level: "debug",
      });
