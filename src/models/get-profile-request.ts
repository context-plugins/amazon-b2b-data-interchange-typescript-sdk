import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetProfileRequest = {
  /** Specifies the unique, system-generated identifier for the profile. */
  profileId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getProfileRequestSchema: Schema<GetProfileRequest> = s.object<GetProfileRequest>(
  {
    profileId: s.string(),
  },
  { additionalProperties: s.json() },
);
