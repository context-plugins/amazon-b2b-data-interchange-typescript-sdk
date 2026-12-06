import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { s3LocationSchema, type S3Location } from "./s3-location.js";

export type StartTransformerJobRequest = {
  inputFile: S3Location;
  outputLocation: S3Location;
  /** Specifies the system-assigned unique identifier for the transformer. */
  transformerId: string;
  /** Reserved for future use. */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startTransformerJobRequestSchema: Schema<StartTransformerJobRequest> =
  s.object<StartTransformerJobRequest>(
    {
      inputFile: s3LocationSchema,
      outputLocation: s3LocationSchema,
      transformerId: s.string(),
      clientToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
