import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteTransformer = {
  B2BiDeleteTransformer: "B2BI.DeleteTransformer",
} as const;
export type XAmzTargetDeleteTransformer =
  | (typeof XAmzTargetDeleteTransformer)[keyof typeof XAmzTargetDeleteTransformer]
  | (string & {});

export const xAmzTargetDeleteTransformerSchema: EnumSchema<XAmzTargetDeleteTransformer> =
  s.enumOf<XAmzTargetDeleteTransformer>(XAmzTargetDeleteTransformer);
