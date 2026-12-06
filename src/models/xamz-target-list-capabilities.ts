import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListCapabilities = {
  B2BiListCapabilities: "B2BI.ListCapabilities",
} as const;
export type XAmzTargetListCapabilities =
  | (typeof XAmzTargetListCapabilities)[keyof typeof XAmzTargetListCapabilities]
  | (string & {});

export const xAmzTargetListCapabilitiesSchema: EnumSchema<XAmzTargetListCapabilities> =
  s.enumOf<XAmzTargetListCapabilities>(XAmzTargetListCapabilities);
