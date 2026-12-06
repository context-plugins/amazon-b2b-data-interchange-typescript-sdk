import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type X12Delimiters = {
  /** The component, or sub-element, separator. The default value is : (colon). */
  componentSeparator?: string;
  /** The data element separator. The default value is * (asterisk). */
  dataElementSeparator?: string;
  /** The segment terminator. The default value is ~ (tilde). */
  segmentTerminator?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const x12DelimitersSchema: Schema<X12Delimiters> = s.object<X12Delimiters>(
  {
    componentSeparator: s.optional(s.string()),
    dataElementSeparator: s.optional(s.string()),
    segmentTerminator: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
