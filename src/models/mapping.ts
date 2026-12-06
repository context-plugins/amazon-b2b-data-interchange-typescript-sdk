import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { templateLanguageSchema, type TemplateLanguage } from "./template-language.js";

export type Mapping = {
  /** The transformation language for the template, either XSLT or JSONATA. */
  templateLanguage: TemplateLanguage;
  /**
   * A string that represents the mapping template, in the transformation language specified in
   * templateLanguage.
   */
  template?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mappingSchema: Schema<Mapping> = s.object<Mapping>(
  {
    templateLanguage: templateLanguageSchema,
    template: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
