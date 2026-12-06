import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListPartnerships = {
  B2BiListPartnerships: "B2BI.ListPartnerships",
} as const;
export type XAmzTargetListPartnerships =
  | (typeof XAmzTargetListPartnerships)[keyof typeof XAmzTargetListPartnerships]
  | (string & {});

export const xAmzTargetListPartnershipsSchema: EnumSchema<XAmzTargetListPartnerships> =
  s.enumOf<XAmzTargetListPartnerships>(XAmzTargetListPartnerships);
