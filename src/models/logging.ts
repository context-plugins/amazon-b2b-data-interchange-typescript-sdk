import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specifies whether or not logging is enabled for this profile. */
export const Logging = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type Logging = (typeof Logging)[keyof typeof Logging] | (string & {});

export const loggingSchema: EnumSchema<Logging> = s.enumOf<Logging>(Logging);
