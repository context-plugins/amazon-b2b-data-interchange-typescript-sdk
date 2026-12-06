import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type X12CodeListValidationRule = {
  /**
   * Specifies the four-digit element ID to which the code list modifications apply. This identifies
   * which X12 element will have its allowed code values modified.
   */
  elementId: string;
  /**
   * Specifies a list of code values to add to the element's allowed values. These codes will be
   * considered valid for the specified element in addition to the standard codes defined by the X12
   * specification.
   */
  codesToAdd?: string[];
  /**
   * Specifies a list of code values to remove from the element's allowed values. These codes will
   * be considered invalid for the specified element, even if they are part of the standard codes
   * defined by the X12 specification.
   */
  codesToRemove?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const x12CodeListValidationRuleSchema: Schema<X12CodeListValidationRule> =
  s.object<X12CodeListValidationRule>(
    {
      elementId: s.string(),
      codesToAdd: s.optional(s.array(s.string())),
      codesToRemove: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
