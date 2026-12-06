import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetTransformerJob = {
  B2BiGetTransformerJob: "B2BI.GetTransformerJob",
} as const;
export type XAmzTargetGetTransformerJob =
  | (typeof XAmzTargetGetTransformerJob)[keyof typeof XAmzTargetGetTransformerJob]
  | (string & {});

export const xAmzTargetGetTransformerJobSchema: EnumSchema<XAmzTargetGetTransformerJob> =
  s.enumOf<XAmzTargetGetTransformerJob>(XAmzTargetGetTransformerJob);
