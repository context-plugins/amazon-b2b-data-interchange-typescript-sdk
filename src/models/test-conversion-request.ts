import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { conversionSourceSchema, type ConversionSource } from "./conversion-source.js";
import { conversionTargetSchema, type ConversionTarget } from "./conversion-target.js";

export type TestConversionRequest = {
  source: ConversionSource;
  target: ConversionTarget;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const testConversionRequestSchema: Schema<TestConversionRequest> = s.object<TestConversionRequest>(
  {
    source: conversionSourceSchema,
    target: conversionTargetSchema,
  },
  { additionalProperties: s.json() },
);
