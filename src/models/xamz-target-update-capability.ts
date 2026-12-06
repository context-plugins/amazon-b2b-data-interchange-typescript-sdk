import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateCapability = {
  B2BiUpdateCapability: "B2BI.UpdateCapability",
} as const;
export type XAmzTargetUpdateCapability =
  | (typeof XAmzTargetUpdateCapability)[keyof typeof XAmzTargetUpdateCapability]
  | (string & {});

export const xAmzTargetUpdateCapabilitySchema: EnumSchema<XAmzTargetUpdateCapability> =
  s.enumOf<XAmzTargetUpdateCapability>(XAmzTargetUpdateCapability);
