import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specifies whether this is capability is for inbound or outbound transformations. */
export const CapabilityDirection = {
  Inbound: "INBOUND",
  Outbound: "OUTBOUND",
} as const;
export type CapabilityDirection =
  | (typeof CapabilityDirection)[keyof typeof CapabilityDirection]
  | (string & {});

export const capabilityDirectionSchema: EnumSchema<CapabilityDirection> =
  s.enumOf<CapabilityDirection>(CapabilityDirection);
