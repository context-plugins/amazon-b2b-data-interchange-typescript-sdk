import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  loggingCreateProfileResponseSchema,
  type LoggingCreateProfileResponse,
} from "./logging-create-profile-response.js";

export type CreateProfileResponse = {
  /** Returns the unique, system-generated identifier for the profile. */
  profileId: string;
  /** Returns an Amazon Resource Name (ARN) for the profile. */
  profileArn: string;
  /** Returns the name of the profile, used to identify it. */
  name: string;
  /** Returns the name for the business associated with this profile. */
  businessName: string;
  /** Returns the phone number associated with the profile. */
  phone: string;
  /** Returns the email address associated with this customer profile. */
  email?: string;
  /** Returns whether or not logging is turned on for this profile. */
  logging?: LoggingCreateProfileResponse;
  /** Returns the name of the logging group. */
  logGroupName?: string;
  /** Returns a timestamp representing the time the profile was created. */
  createdAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createProfileResponseSchema: Schema<CreateProfileResponse> = s.object<CreateProfileResponse>(
  {
    profileId: s.string(),
    profileArn: s.string(),
    name: s.string(),
    businessName: s.string(),
    phone: s.string(),
    email: s.optional(s.string()),
    logging: s.optional(s.lazy(() => loggingCreateProfileResponseSchema)),
    logGroupName: s.optional(s.string()),
    createdAt: s.dateTime(),
  },
  { additionalProperties: s.json() },
);
