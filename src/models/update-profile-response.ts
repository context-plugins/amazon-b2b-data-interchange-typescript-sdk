import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { loggingSchema, type Logging } from "./logging.js";

export type UpdateProfileResponse = {
  /** Returns the unique, system-generated identifier for the profile. */
  profileId: string;
  /** Returns an Amazon Resource Name (ARN) for the profile. */
  profileArn: string;
  /** Returns the name of the profile. */
  name: string;
  /** Returns the email address associated with this customer profile. */
  email?: string;
  /** Returns the phone number associated with the profile. */
  phone: string;
  /** Returns the name for the business associated with this profile. */
  businessName: string;
  /** Specifies whether or not logging is enabled for this profile. */
  logging?: Logging;
  /** Returns the name of the logging group. */
  logGroupName?: string;
  /** Returns a timestamp for creation date and time of the profile. */
  createdAt: Date;
  /** Returns a timestamp for last time the profile was modified. */
  modifiedAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateProfileResponseSchema: Schema<UpdateProfileResponse> = s.object<UpdateProfileResponse>(
  {
    profileId: s.string(),
    profileArn: s.string(),
    name: s.string(),
    email: s.optional(s.string()),
    phone: s.string(),
    businessName: s.string(),
    logging: s.optional(s.lazy(() => loggingSchema)),
    logGroupName: s.optional(s.string()),
    createdAt: s.dateTime(),
    modifiedAt: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
