import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Returns whether or not logging is turned on for this profile. */
export const LoggingCreateProfileResponse = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type LoggingCreateProfileResponse =
  | (typeof LoggingCreateProfileResponse)[keyof typeof LoggingCreateProfileResponse]
  | (string & {});

export const loggingCreateProfileResponseSchema: EnumSchema<LoggingCreateProfileResponse> =
  s.enumOf<LoggingCreateProfileResponse>(LoggingCreateProfileResponse);
