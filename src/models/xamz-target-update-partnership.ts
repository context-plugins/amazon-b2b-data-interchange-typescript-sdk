import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdatePartnership = {
  B2BiUpdatePartnership: "B2BI.UpdatePartnership",
} as const;
export type XAmzTargetUpdatePartnership =
  | (typeof XAmzTargetUpdatePartnership)[keyof typeof XAmzTargetUpdatePartnership]
  | (string & {});

export const xAmzTargetUpdatePartnershipSchema: EnumSchema<XAmzTargetUpdatePartnership> =
  s.enumOf<XAmzTargetUpdatePartnership>(XAmzTargetUpdatePartnership);
