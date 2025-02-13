import { OTLPTraceExporter } from "@opentelemetry/exporter-trace-otlp-grpc";
import { Resource } from "@opentelemetry/resources";
import { NodeSDK } from "@opentelemetry/sdk-node";
import { BatchSpanProcessor } from "@opentelemetry/sdk-trace-node";
import { ATTR_SERVICE_NAME } from "@opentelemetry/semantic-conventions";

const sdk = new NodeSDK({
  resource: new Resource({
    [ATTR_SERVICE_NAME]: "frontend",
  }),
  //   spanProcessor: new BatchSpanProcessor(
  //     new OTLPTraceExporter({
  //       url: process.env.TEMPO_BACKEND_URL,
  //     }),
  //   ),
});
sdk.start();
