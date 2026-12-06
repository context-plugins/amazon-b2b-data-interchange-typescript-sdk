import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAwsB2BDataInterchangeProfilesApi = {
  B2BiCreateProfile: "B2BI.CreateProfile",
} as const;
export type XAmzTargetAwsB2BDataInterchangeProfilesApi =
  | (typeof XAmzTargetAwsB2BDataInterchangeProfilesApi)[keyof typeof XAmzTargetAwsB2BDataInterchangeProfilesApi]
  | (string & {});

export const xAmzTargetAwsB2BDataInterchangeProfilesApiSchema: EnumSchema<XAmzTargetAwsB2BDataInterchangeProfilesApi> =
  s.enumOf<XAmzTargetAwsB2BDataInterchangeProfilesApi>(XAmzTargetAwsB2BDataInterchangeProfilesApi);
