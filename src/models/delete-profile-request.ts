import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteProfileRequest = {
  /** Specifies the unique, system-generated identifier for the profile. */
  profileId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteProfileRequestSchema: Schema<DeleteProfileRequest> = s.object<DeleteProfileRequest>(
  {
    profileId: s.string(),
  },
  { additionalProperties: s.json() },
);
