import { defineFunction } from "@aws-amplify/backend";
import { Runtime, Code, Function } from "aws-cdk-lib/aws-lambda";
import { Duration } from "aws-cdk-lib";
import { Construct } from "constructs";
import * as path from "node:path";
import { fileURLToPath } from "node:url";

// Get current directory path in ESM
const functionDir = path.dirname(fileURLToPath(import.meta.url));

export const sayHello = defineFunction((scope: Construct) => {
  return new Function(scope, "say-hello", {
    runtime: Runtime.PYTHON_3_11,
    handler: "index.handler", // Refers to handler() in index.py
    code: Code.fromAsset(functionDir),
    memorySize: 128,
    timeout: Duration.seconds(5),
    environment: {
      GREETING_MESSAGE: 'Hello, World!',
    },
  });
});
