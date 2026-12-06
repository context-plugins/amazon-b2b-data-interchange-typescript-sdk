import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGenerateMapping = {
  B2BiGenerateMapping: "B2BI.GenerateMapping",
} as const;
export type XAmzTargetGenerateMapping =
  | (typeof XAmzTargetGenerateMapping)[keyof typeof XAmzTargetGenerateMapping]
  | (string & {});

export const xAmzTargetGenerateMappingSchema: EnumSchema<XAmzTargetGenerateMapping> =
  s.enumOf<XAmzTargetGenerateMapping>(XAmzTargetGenerateMapping);
