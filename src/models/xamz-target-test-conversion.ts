import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetTestConversion = {
  B2BiTestConversion: "B2BI.TestConversion",
} as const;
export type XAmzTargetTestConversion =
  | (typeof XAmzTargetTestConversion)[keyof typeof XAmzTargetTestConversion]
  | (string & {});

export const xAmzTargetTestConversionSchema: EnumSchema<XAmzTargetTestConversion> =
  s.enumOf<XAmzTargetTestConversion>(XAmzTargetTestConversion);
