import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetPartnership = {
  B2BiGetPartnership: "B2BI.GetPartnership",
} as const;
export type XAmzTargetGetPartnership =
  | (typeof XAmzTargetGetPartnership)[keyof typeof XAmzTargetGetPartnership]
  | (string & {});

export const xAmzTargetGetPartnershipSchema: EnumSchema<XAmzTargetGetPartnership> =
  s.enumOf<XAmzTargetGetPartnership>(XAmzTargetGetPartnership);
