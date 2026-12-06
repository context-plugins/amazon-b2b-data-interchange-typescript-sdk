import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAwsB2BDataInterchangeTagsApi = {
  B2BiListTagsForResource: "B2BI.ListTagsForResource",
} as const;
export type XAmzTargetAwsB2BDataInterchangeTagsApi =
  | (typeof XAmzTargetAwsB2BDataInterchangeTagsApi)[keyof typeof XAmzTargetAwsB2BDataInterchangeTagsApi]
  | (string & {});

export const xAmzTargetAwsB2BDataInterchangeTagsApiSchema: EnumSchema<XAmzTargetAwsB2BDataInterchangeTagsApi> =
  s.enumOf<XAmzTargetAwsB2BDataInterchangeTagsApi>(XAmzTargetAwsB2BDataInterchangeTagsApi);
