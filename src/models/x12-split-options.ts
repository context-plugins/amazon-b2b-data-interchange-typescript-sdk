import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { splitBySchema, type SplitBy } from "./split-by.js";

export type X12SplitOptions = {
  /**
   * Specifies the method used to split X12 EDI files. Valid values include TRANSACTION (split by
   * individual transaction sets), or NONE (no splitting).
   */
  splitBy: SplitBy;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const x12SplitOptionsSchema: Schema<X12SplitOptions> = s.object<X12SplitOptions>(
  {
    splitBy: splitBySchema,
  },
  { additionalProperties: s.json() },
);
