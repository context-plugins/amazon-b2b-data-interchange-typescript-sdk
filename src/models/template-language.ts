import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The transformation language for the template, either XSLT or JSONATA. */
export const TemplateLanguage = {
  Xslt: "XSLT",
  Jsonata: "JSONATA",
} as const;
export type TemplateLanguage = (typeof TemplateLanguage)[keyof typeof TemplateLanguage] | (string & {});

export const templateLanguageSchema: EnumSchema<TemplateLanguage> =
  s.enumOf<TemplateLanguage>(TemplateLanguage);
