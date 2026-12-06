import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type S3Location = {
  /** Specifies the name of the Amazon S3 bucket. */
  bucketName?: string;
  /** Specifies the Amazon S3 key for the file location. */
  key?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const s3LocationSchema: Schema<S3Location> = s.object<S3Location>(
  {
    bucketName: s.optional(s.string()),
    key: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
