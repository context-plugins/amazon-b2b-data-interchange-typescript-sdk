import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Returns whether or not logging is enabled for this profile. */
export const LoggingGetProfileResponse = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type LoggingGetProfileResponse =
  | (typeof LoggingGetProfileResponse)[keyof typeof LoggingGetProfileResponse]
  | (string & {});

export const loggingGetProfileResponseSchema: EnumSchema<LoggingGetProfileResponse> =
  s.enumOf<LoggingGetProfileResponse>(LoggingGetProfileResponse);
