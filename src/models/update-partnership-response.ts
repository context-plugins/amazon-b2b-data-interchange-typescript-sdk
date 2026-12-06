import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { capabilityOptionsSchema, type CapabilityOptions } from "./capability-options.js";

export type UpdatePartnershipResponse = {
  /**
   * Returns the unique, system-generated identifier for the profile connected to this partnership.
   */
  profileId: string;
  /** Returns the unique, system-generated identifier for a partnership. */
  partnershipId: string;
  /**
   * Returns an Amazon Resource Name (ARN) for a specific Amazon Web Services resource, such as a
   * capability, partnership, profile, or transformer.
   */
  partnershipArn: string;
  /** The name of the partnership, used to identify it. */
  name?: string;
  /** Returns the email address associated with this trading partner. */
  email?: string;
  /** Returns the phone number associated with the partnership. */
  phone?: string;
  /** Returns one or more capabilities associated with this partnership. */
  capabilities?: string[];
  capabilityOptions?: CapabilityOptions;
  /** Returns the unique, system-generated identifier for a trading partner. */
  tradingPartnerId?: string;
  /**
   * Returns a timestamp that identifies the most recent date and time that the partnership was
   * modified.
   */
  createdAt: Date;
  /**
   * Returns a timestamp that identifies the most recent date and time that the partnership was
   * modified.
   */
  modifiedAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updatePartnershipResponseSchema: Schema<UpdatePartnershipResponse> =
  s.object<UpdatePartnershipResponse>(
    {
      profileId: s.string(),
      partnershipId: s.string(),
      partnershipArn: s.string(),
      name: s.optional(s.string()),
      email: s.optional(s.string()),
      phone: s.optional(s.string()),
      capabilities: s.optional(s.array(s.string())),
      capabilityOptions: s.optional(s.lazy(() => capabilityOptionsSchema)),
      tradingPartnerId: s.optional(s.string()),
      createdAt: s.dateTime(),
      modifiedAt: s.optional(s.dateTime()),
    },
    { additionalProperties: s.json() },
  );
