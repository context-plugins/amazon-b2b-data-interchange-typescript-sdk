import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { capabilityOptionsSchema, type CapabilityOptions } from "./capability-options.js";
import { tagSchema, type Tag } from "./tag.js";

export type CreatePartnershipRequest = {
  /**
   * Specifies the unique, system-generated identifier for the profile connected to this
   * partnership.
   */
  profileId: string;
  /** Specifies a descriptive name for the partnership. */
  name: string;
  /** Specifies the email address associated with this trading partner. */
  email: string;
  /** Specifies the phone number associated with the partnership. */
  phone?: string;
  /** Specifies a list of the capabilities associated with this partnership. */
  capabilities: string[];
  capabilityOptions?: CapabilityOptions;
  /** Reserved for future use. */
  clientToken?: string;
  /**
   * Specifies the key-value pairs assigned to ARNs that you can use to group and search for
   * resources by type. You can attach this metadata to resources (capabilities, partnerships, and
   * so on) for any purpose.
   */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createPartnershipRequestSchema: Schema<CreatePartnershipRequest> =
  s.object<CreatePartnershipRequest>(
    {
      profileId: s.string(),
      name: s.string(),
      email: s.string(),
      phone: s.optional(s.string()),
      capabilities: s.array(s.string()),
      capabilityOptions: s.optional(s.lazy(() => capabilityOptionsSchema)),
      clientToken: s.optional(s.string()),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
    },
    { additionalProperties: s.json() },
  );
