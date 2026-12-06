import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetStartTransformerJob = {
  B2BiStartTransformerJob: "B2BI.StartTransformerJob",
} as const;
export type XAmzTargetStartTransformerJob =
  | (typeof XAmzTargetStartTransformerJob)[keyof typeof XAmzTargetStartTransformerJob]
  | (string & {});

export const xAmzTargetStartTransformerJobSchema: EnumSchema<XAmzTargetStartTransformerJob> =
  s.enumOf<XAmzTargetStartTransformerJob>(XAmzTargetStartTransformerJob);
