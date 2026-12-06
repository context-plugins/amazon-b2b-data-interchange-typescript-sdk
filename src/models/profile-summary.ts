import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { loggingSchema, type Logging } from "./logging.js";

export type ProfileSummary = {
  /** Returns the unique, system-generated identifier for the profile. */
  profileId: string;
  /** Returns the display name for profile. */
  name: string;
  /** Returns the name for the business associated with this profile. */
  businessName: string;
  /** Specifies whether or not logging is enabled for this profile. */
  logging?: Logging;
  /** Returns the name of the logging group. */
  logGroupName?: string;
  /** Returns the timestamp for creation date and time of the profile. */
  createdAt: Date;
  /**
   * Returns the timestamp that identifies the most recent date and time that the profile was
   * modified.
   */
  modifiedAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const profileSummarySchema: Schema<ProfileSummary> = s.object<ProfileSummary>(
  {
    profileId: s.string(),
    name: s.string(),
    businessName: s.string(),
    logging: s.optional(s.lazy(() => loggingSchema)),
    logGroupName: s.optional(s.string()),
    createdAt: s.dateTime(),
    modifiedAt: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
