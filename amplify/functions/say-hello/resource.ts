import { defineFunction } from "@aws-amplify/backend";
import { Runtime, Code, Function } from "aws-cdk-lib/aws-lambda";
import { Duration } from "aws-cdk-lib";
import * as path from "node:path";
import { fileURLToPath } from "node:url";

const functionDir = path.dirname(fileURLToPath(import.meta.url));

export const sayHello = defineFunction((scope) => {
  return new Function(scope, "say-hello-lambda", {
    runtime: Runtime.PYTHON_3_11,
    handler: "index.handler", // Refers to handler() in index.py in this same folder
    code: Code.fromAsset(functionDir),
    memorySize: 128,
    timeout: Duration.seconds(5),
    environment: {
      GREETING_MESSAGE: 'Hello, World!',
    },
  });
});
