import { OTLPTraceExporter } from "@opentelemetry/exporter-trace-otlp-grpc";
import { HttpInstrumentation } from "@opentelemetry/instrumentation-http";
import { NestInstrumentation } from "@opentelemetry/instrumentation-nestjs-core";
import { NodeSDK, tracing } from "@opentelemetry/sdk-node";

export const otelSDK = new NodeSDK({
  spanProcessor: new tracing.BatchSpanProcessor(
    new OTLPTraceExporter({
      url: process.env.TEMPO_BACKEND_URL,
    }),
  ),
  instrumentations: [new HttpInstrumentation(), new NestInstrumentation()],
});

process.on("SIGTERM", () => {
  otelSDK
    .shutdown()
    .then(
      () => console.log("SDK shut down successfully"),
      (err) => console.log("Error shutting down SDK", err),
    )
    .finally(() => process.exit(0));
});
