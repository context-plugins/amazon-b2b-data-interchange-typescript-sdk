import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAwsB2BDataInterchangePartnershipsApi = {
  B2BiCreatePartnership: "B2BI.CreatePartnership",
} as const;
export type XAmzTargetAwsB2BDataInterchangePartnershipsApi =
  | (typeof XAmzTargetAwsB2BDataInterchangePartnershipsApi)[keyof typeof XAmzTargetAwsB2BDataInterchangePartnershipsApi]
  | (string & {});

export const xAmzTargetAwsB2BDataInterchangePartnershipsApiSchema: EnumSchema<XAmzTargetAwsB2BDataInterchangePartnershipsApi> =
  s.enumOf<XAmzTargetAwsB2BDataInterchangePartnershipsApi>(XAmzTargetAwsB2BDataInterchangePartnershipsApi);
