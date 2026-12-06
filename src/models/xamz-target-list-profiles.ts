import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListProfiles = {
  B2BiListProfiles: "B2BI.ListProfiles",
} as const;
export type XAmzTargetListProfiles =
  | (typeof XAmzTargetListProfiles)[keyof typeof XAmzTargetListProfiles]
  | (string & {});

export const xAmzTargetListProfilesSchema: EnumSchema<XAmzTargetListProfiles> =
  s.enumOf<XAmzTargetListProfiles>(XAmzTargetListProfiles);
