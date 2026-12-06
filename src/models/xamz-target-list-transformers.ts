import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListTransformers = {
  B2BiListTransformers: "B2BI.ListTransformers",
} as const;
export type XAmzTargetListTransformers =
  | (typeof XAmzTargetListTransformers)[keyof typeof XAmzTargetListTransformers]
  | (string & {});

export const xAmzTargetListTransformersSchema: EnumSchema<XAmzTargetListTransformers> =
  s.enumOf<XAmzTargetListTransformers>(XAmzTargetListTransformers);
