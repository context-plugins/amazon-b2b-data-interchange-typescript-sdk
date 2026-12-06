import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetTestMapping = {
  B2BiTestMapping: "B2BI.TestMapping",
} as const;
export type XAmzTargetTestMapping =
  | (typeof XAmzTargetTestMapping)[keyof typeof XAmzTargetTestMapping]
  | (string & {});

export const xAmzTargetTestMappingSchema: EnumSchema<XAmzTargetTestMapping> =
  s.enumOf<XAmzTargetTestMapping>(XAmzTargetTestMapping);
