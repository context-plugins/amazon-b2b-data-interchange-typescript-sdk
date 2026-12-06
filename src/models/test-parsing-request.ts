import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { advancedOptionsSchema, type AdvancedOptions } from "./advanced-options.js";
import { ediTypeSchema, type EdiType } from "./edi-type.js";
import { fileFormatNotusedSchema, type FileFormatNotused } from "./file-format-notused.js";
import { s3LocationSchema, type S3Location } from "./s3-location.js";

export type TestParsingRequest = {
  inputFile: S3Location;
  /**
   * Specifies that the currently supported file formats for EDI transformations are JSON and XML.
   */
  fileFormat: FileFormatNotused;
  /** Exactly one member is set. */
  ediType: EdiType;
  advancedOptions?: AdvancedOptions;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const testParsingRequestSchema: Schema<TestParsingRequest> = s.object<TestParsingRequest>(
  {
    inputFile: s3LocationSchema,
    fileFormat: fileFormatNotusedSchema,
    ediType: ediTypeSchema,
    advancedOptions: s.optional(s.lazy(() => advancedOptionsSchema)),
  },
  { additionalProperties: s.json() },
);
