import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CapabilitySummary = {
  /** Returns a system-assigned unique identifier for the capability. */
  capabilityId: string;
  /** The display name of the capability. */
  name: string;
  /** Returns the type of the capability. Currently, only edi is supported. @default "edi" */
  type?: "edi";
  /** Returns a timestamp for creation date and time of the capability. */
  createdAt: Date;
  /**
   * Returns a timestamp that identifies the most recent date and time that the capability was
   * modified.
   */
  modifiedAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const capabilitySummarySchema: Schema<CapabilitySummary> = s.object<CapabilitySummary>(
  {
    capabilityId: s.string(),
    name: s.string(),
    type: s.defaulted(s.literal("edi"), "edi"),
    createdAt: s.dateTime(),
    modifiedAt: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
