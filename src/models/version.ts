import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Returns the version to use for the specified X12 transaction set. */
export const Version = {
  Version4010: "VERSION_4010",
  Version4030: "VERSION_4030",
  Version4050: "VERSION_4050",
  Version4060: "VERSION_4060",
  Version5010: "VERSION_5010",
  Version5010Hipaa: "VERSION_5010_HIPAA",
} as const;
export type Version = (typeof Version)[keyof typeof Version] | (string & {});

export const versionSchema: EnumSchema<Version> = s.enumOf<Version>(Version);
