import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateProfileRequest = {
  /** Specifies the unique, system-generated identifier for the profile. */
  profileId: string;
  /** The name of the profile, used to identify it. */
  name?: string;
  /** Specifies the email address associated with this customer profile. */
  email?: string;
  /** Specifies the phone number associated with the profile. */
  phone?: string;
  /** Specifies the name for the business associated with this profile. */
  businessName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateProfileRequestSchema: Schema<UpdateProfileRequest> = s.object<UpdateProfileRequest>(
  {
    profileId: s.string(),
    name: s.optional(s.string()),
    email: s.optional(s.string()),
    phone: s.optional(s.string()),
    businessName: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
