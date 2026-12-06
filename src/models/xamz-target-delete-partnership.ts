import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeletePartnership = {
  B2BiDeletePartnership: "B2BI.DeletePartnership",
} as const;
export type XAmzTargetDeletePartnership =
  | (typeof XAmzTargetDeletePartnership)[keyof typeof XAmzTargetDeletePartnership]
  | (string & {});

export const xAmzTargetDeletePartnershipSchema: EnumSchema<XAmzTargetDeletePartnership> =
  s.enumOf<XAmzTargetDeletePartnership>(XAmzTargetDeletePartnership);
