import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Gs05TimeFormat = {
  Hhmm: "HHMM",
  Hhmmss: "HHMMSS",
  Hhmmssdd: "HHMMSSDD",
} as const;
export type Gs05TimeFormat = (typeof Gs05TimeFormat)[keyof typeof Gs05TimeFormat] | (string & {});

export const gs05TimeFormatSchema: EnumSchema<Gs05TimeFormat> = s.enumOf<Gs05TimeFormat>(Gs05TimeFormat);
