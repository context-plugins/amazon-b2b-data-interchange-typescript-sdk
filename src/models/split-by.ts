import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies the method used to split X12 EDI files. Valid values include TRANSACTION (split by
 * individual transaction sets), or NONE (no splitting).
 */
export const SplitBy = {
  None: "NONE",
  Transaction: "TRANSACTION",
} as const;
export type SplitBy = (typeof SplitBy)[keyof typeof SplitBy] | (string & {});

export const splitBySchema: EnumSchema<SplitBy> = s.enumOf<SplitBy>(SplitBy);
