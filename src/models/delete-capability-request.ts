import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteCapabilityRequest = {
  /** Specifies a system-assigned unique identifier for the capability. */
  capabilityId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteCapabilityRequestSchema: Schema<DeleteCapabilityRequest> =
  s.object<DeleteCapabilityRequest>(
    {
      capabilityId: s.string(),
    },
    { additionalProperties: s.json() },
  );
