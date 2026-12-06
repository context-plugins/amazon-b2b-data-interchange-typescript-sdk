import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { advancedOptionsSchema, type AdvancedOptions } from "./advanced-options.js";
import {
  conversionTargetFormatDetailsSchema,
  type ConversionTargetFormatDetails,
} from "./conversion-target-format-details.js";
import { outputSampleFileSourceSchema, type OutputSampleFileSource } from "./output-sample-file-source.js";

export type ConversionTarget = {
  /** Currently, only X12 format is supported. @default "X12" */
  fileFormat?: "X12";
  /** Exactly one member is set. */
  formatDetails?: ConversionTargetFormatDetails;
  /** Exactly one member is set. */
  outputSampleFile?: OutputSampleFileSource;
  advancedOptions?: AdvancedOptions;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const conversionTargetSchema: Schema<ConversionTarget> = s.object<ConversionTarget>(
  {
    fileFormat: s.defaulted(s.literal("X12"), "X12"),
    formatDetails: s.optional(s.lazy(() => conversionTargetFormatDetailsSchema)),
    outputSampleFile: s.optional(s.lazy(() => outputSampleFileSourceSchema)),
    advancedOptions: s.optional(s.lazy(() => advancedOptionsSchema)),
  },
  { additionalProperties: s.json() },
);
