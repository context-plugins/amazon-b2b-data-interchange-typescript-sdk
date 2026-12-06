import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { loggingSchema, type Logging } from "./logging.js";
import { tagSchema, type Tag } from "./tag.js";

export type CreateProfileRequest = {
  /** Specifies the name of the profile. */
  name: string;
  /** Specifies the email address associated with this customer profile. */
  email?: string;
  /** Specifies the phone number associated with the profile. */
  phone: string;
  /** Specifies the name for the business associated with this profile. */
  businessName: string;
  /** Specifies whether or not logging is enabled for this profile. */
  logging: Logging;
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

export const createProfileRequestSchema: Schema<CreateProfileRequest> = s.object<CreateProfileRequest>(
  {
    name: s.string(),
    email: s.optional(s.string()),
    phone: s.string(),
    businessName: s.string(),
    logging: loggingSchema,
    clientToken: s.optional(s.string()),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
  },
  { additionalProperties: s.json() },
);
