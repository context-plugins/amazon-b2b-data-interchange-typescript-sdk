import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  loggingGetProfileResponseSchema,
  type LoggingGetProfileResponse,
} from "./logging-get-profile-response.js";

export type GetProfileResponse = {
  /** Returns the unique, system-generated identifier for the profile. */
  profileId: string;
  /**
   * Returns an Amazon Resource Name (ARN) for a specific Amazon Web Services resource, such as a
   * capability, partnership, profile, or transformer.
   */
  profileArn: string;
  /** Returns the name of the profile, used to identify it. */
  name: string;
  /** Returns the email address associated with this customer profile. */
  email?: string;
  /** Returns the phone number associated with the profile. */
  phone: string;
  /** Returns the name for the business associated with this profile. */
  businessName: string;
  /** Returns whether or not logging is enabled for this profile. */
  logging?: LoggingGetProfileResponse;
  /** Returns the name of the logging group. */
  logGroupName?: string;
  /** Returns a timestamp for creation date and time of the transformer. */
  createdAt: Date;
  /** Returns a timestamp for last time the profile was modified. */
  modifiedAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getProfileResponseSchema: Schema<GetProfileResponse> = s.object<GetProfileResponse>(
  {
    profileId: s.string(),
    profileArn: s.string(),
    name: s.string(),
    email: s.optional(s.string()),
    phone: s.string(),
    businessName: s.string(),
    logging: s.optional(s.lazy(() => loggingGetProfileResponseSchema)),
    logGroupName: s.optional(s.string()),
    createdAt: s.dateTime(),
    modifiedAt: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
