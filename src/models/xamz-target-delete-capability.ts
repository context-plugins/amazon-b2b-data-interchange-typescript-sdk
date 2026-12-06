import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteCapability = {
  B2BiDeleteCapability: "B2BI.DeleteCapability",
} as const;
export type XAmzTargetDeleteCapability =
  | (typeof XAmzTargetDeleteCapability)[keyof typeof XAmzTargetDeleteCapability]
  | (string & {});

export const xAmzTargetDeleteCapabilitySchema: EnumSchema<XAmzTargetDeleteCapability> =
  s.enumOf<XAmzTargetDeleteCapability>(XAmzTargetDeleteCapability);
