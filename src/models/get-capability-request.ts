import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetCapabilityRequest = {
  /** Specifies a system-assigned unique identifier for the capability. */
  capabilityId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getCapabilityRequestSchema: Schema<GetCapabilityRequest> = s.object<GetCapabilityRequest>(
  {
    capabilityId: s.string(),
  },
  { additionalProperties: s.json() },
);
