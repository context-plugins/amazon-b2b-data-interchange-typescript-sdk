import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetTestParsing = {
  B2BiTestParsing: "B2BI.TestParsing",
} as const;
export type XAmzTargetTestParsing =
  | (typeof XAmzTargetTestParsing)[keyof typeof XAmzTargetTestParsing]
  | (string & {});

export const xAmzTargetTestParsingSchema: EnumSchema<XAmzTargetTestParsing> =
  s.enumOf<XAmzTargetTestParsing>(XAmzTargetTestParsing);
