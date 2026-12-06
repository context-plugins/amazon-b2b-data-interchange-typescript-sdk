import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { x12AdvancedOptionsSchema, type X12AdvancedOptions } from "./x12-advanced-options.js";

export type AdvancedOptions = {
  x12?: X12AdvancedOptions;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const advancedOptionsSchema: Schema<AdvancedOptions> = s.object<AdvancedOptions>(
  {
    x12: s.optional(s.lazy(() => x12AdvancedOptionsSchema)),
  },
  { additionalProperties: s.json() },
);
