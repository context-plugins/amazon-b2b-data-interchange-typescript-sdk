import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { capabilityOptionsSchema, type CapabilityOptions } from "./capability-options.js";

export type UpdatePartnershipRequest = {
  /** Specifies the unique, system-generated identifier for a partnership. */
  partnershipId: string;
  /** The name of the partnership, used to identify it. */
  name?: string;
  /** List of the capabilities associated with this partnership. */
  capabilities?: string[];
  capabilityOptions?: CapabilityOptions;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updatePartnershipRequestSchema: Schema<UpdatePartnershipRequest> =
  s.object<UpdatePartnershipRequest>(
    {
      partnershipId: s.string(),
      name: s.optional(s.string()),
      capabilities: s.optional(s.array(s.string())),
      capabilityOptions: s.optional(s.lazy(() => capabilityOptionsSchema)),
    },
    { additionalProperties: s.json() },
  );
