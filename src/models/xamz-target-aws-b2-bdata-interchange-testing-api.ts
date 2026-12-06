import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAwsB2BDataInterchangeTestingApi = {
  B2BiCreateStarterMappingTemplate: "B2BI.CreateStarterMappingTemplate",
} as const;
export type XAmzTargetAwsB2BDataInterchangeTestingApi =
  | (typeof XAmzTargetAwsB2BDataInterchangeTestingApi)[keyof typeof XAmzTargetAwsB2BDataInterchangeTestingApi]
  | (string & {});

export const xAmzTargetAwsB2BDataInterchangeTestingApiSchema: EnumSchema<XAmzTargetAwsB2BDataInterchangeTestingApi> =
  s.enumOf<XAmzTargetAwsB2BDataInterchangeTestingApi>(XAmzTargetAwsB2BDataInterchangeTestingApi);
