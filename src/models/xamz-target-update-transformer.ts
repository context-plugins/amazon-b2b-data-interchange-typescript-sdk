import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateTransformer = {
  B2BiUpdateTransformer: "B2BI.UpdateTransformer",
} as const;
export type XAmzTargetUpdateTransformer =
  | (typeof XAmzTargetUpdateTransformer)[keyof typeof XAmzTargetUpdateTransformer]
  | (string & {});

export const xAmzTargetUpdateTransformerSchema: EnumSchema<XAmzTargetUpdateTransformer> =
  s.enumOf<XAmzTargetUpdateTransformer>(XAmzTargetUpdateTransformer);
