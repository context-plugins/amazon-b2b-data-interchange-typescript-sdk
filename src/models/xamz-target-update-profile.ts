import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateProfile = {
  B2BiUpdateProfile: "B2BI.UpdateProfile",
} as const;
export type XAmzTargetUpdateProfile =
  | (typeof XAmzTargetUpdateProfile)[keyof typeof XAmzTargetUpdateProfile]
  | (string & {});

export const xAmzTargetUpdateProfileSchema: EnumSchema<XAmzTargetUpdateProfile> =
  s.enumOf<XAmzTargetUpdateProfile>(XAmzTargetUpdateProfile);
