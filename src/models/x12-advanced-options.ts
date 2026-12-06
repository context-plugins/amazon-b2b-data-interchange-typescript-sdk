import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { x12SplitOptionsSchema, type X12SplitOptions } from "./x12-split-options.js";
import { x12ValidationOptionsSchema, type X12ValidationOptions } from "./x12-validation-options.js";

export type X12AdvancedOptions = {
  splitOptions?: X12SplitOptions;
  validationOptions?: X12ValidationOptions;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const x12AdvancedOptionsSchema: Schema<X12AdvancedOptions> = s.object<X12AdvancedOptions>(
  {
    splitOptions: s.optional(s.lazy(() => x12SplitOptionsSchema)),
    validationOptions: s.optional(s.lazy(() => x12ValidationOptionsSchema)),
  },
  { additionalProperties: s.json() },
);
