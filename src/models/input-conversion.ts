import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { advancedOptionsSchema, type AdvancedOptions } from "./advanced-options.js";
import { formatOptionsSchema, type FormatOptions } from "./format-options.js";

export type InputConversion = {
  /** The format for the transformer input: currently on X12 is supported. @default "X12" */
  fromFormat?: "X12";
  /** Exactly one member is set. */
  formatOptions?: FormatOptions;
  advancedOptions?: AdvancedOptions;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const inputConversionSchema: Schema<InputConversion> = s.object<InputConversion>(
  {
    fromFormat: s.defaulted(s.literal("X12"), "X12"),
    formatOptions: s.optional(s.lazy(() => formatOptionsSchema)),
    advancedOptions: s.optional(s.lazy(() => advancedOptionsSchema)),
  },
  { additionalProperties: s.json() },
);
