import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAwsB2BDataInterchangeTransformersApi = {
  B2BiCreateTransformer: "B2BI.CreateTransformer",
} as const;
export type XAmzTargetAwsB2BDataInterchangeTransformersApi =
  | (typeof XAmzTargetAwsB2BDataInterchangeTransformersApi)[keyof typeof XAmzTargetAwsB2BDataInterchangeTransformersApi]
  | (string & {});

export const xAmzTargetAwsB2BDataInterchangeTransformersApiSchema: EnumSchema<XAmzTargetAwsB2BDataInterchangeTransformersApi> =
  s.enumOf<XAmzTargetAwsB2BDataInterchangeTransformersApi>(XAmzTargetAwsB2BDataInterchangeTransformersApi);
