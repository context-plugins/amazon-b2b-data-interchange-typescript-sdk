import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type X12ElementLengthValidationRule = {
  /**
   * Specifies the four-digit element ID to which the length constraints will be applied. This
   * identifies which X12 element will have its length requirements modified.
   */
  elementId: string;
  /**
   * Specifies the maximum allowed length for the identified element. This value must be between 1
   * and 200 characters and defines the upper limit for the element's content length.
   */
  maxLength: number;
  /**
   * Specifies the minimum required length for the identified element. This value must be between 1
   * and 200 characters and defines the lower limit for the element's content length.
   */
  minLength: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const x12ElementLengthValidationRuleSchema: Schema<X12ElementLengthValidationRule> =
  s.object<X12ElementLengthValidationRule>(
    {
      elementId: s.string(),
      maxLength: s.int(),
      minLength: s.int(),
    },
    { additionalProperties: s.json() },
  );
