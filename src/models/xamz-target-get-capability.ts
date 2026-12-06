import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetCapability = {
  B2BiGetCapability: "B2BI.GetCapability",
} as const;
export type XAmzTargetGetCapability =
  | (typeof XAmzTargetGetCapability)[keyof typeof XAmzTargetGetCapability]
  | (string & {});

export const xAmzTargetGetCapabilitySchema: EnumSchema<XAmzTargetGetCapability> =
  s.enumOf<XAmzTargetGetCapability>(XAmzTargetGetCapability);
