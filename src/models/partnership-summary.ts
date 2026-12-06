import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { capabilityOptionsSchema, type CapabilityOptions } from "./capability-options.js";

export type PartnershipSummary = {
  /**
   * Returns the unique, system-generated identifier for the profile connected to this partnership.
   */
  profileId: string;
  /** Returns the unique, system-generated identifier for a partnership. */
  partnershipId: string;
  /** Returns the name of the partnership. */
  name?: string;
  /** Returns one or more capabilities associated with this partnership. */
  capabilities?: string[];
  capabilityOptions?: CapabilityOptions;
  /** Returns the unique, system-generated identifier for a trading partner. */
  tradingPartnerId?: string;
  /** Returns a timestamp for creation date and time of the partnership. */
  createdAt: Date;
  /**
   * Returns a timestamp that identifies the most recent date and time that the partnership was
   * modified.
   */
  modifiedAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const partnershipSummarySchema: Schema<PartnershipSummary> = s.object<PartnershipSummary>(
  {
    profileId: s.string(),
    partnershipId: s.string(),
    name: s.optional(s.string()),
    capabilities: s.optional(s.array(s.string())),
    capabilityOptions: s.optional(s.lazy(() => capabilityOptionsSchema)),
    tradingPartnerId: s.optional(s.string()),
    createdAt: s.dateTime(),
    modifiedAt: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
