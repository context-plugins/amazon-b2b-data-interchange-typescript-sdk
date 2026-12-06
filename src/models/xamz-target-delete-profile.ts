import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteProfile = {
  B2BiDeleteProfile: "B2BI.DeleteProfile",
} as const;
export type XAmzTargetDeleteProfile =
  | (typeof XAmzTargetDeleteProfile)[keyof typeof XAmzTargetDeleteProfile]
  | (string & {});

export const xAmzTargetDeleteProfileSchema: EnumSchema<XAmzTargetDeleteProfile> =
  s.enumOf<XAmzTargetDeleteProfile>(XAmzTargetDeleteProfile);
