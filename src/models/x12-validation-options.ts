import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { x12ValidationRuleSchema, type X12ValidationRule } from "./x12-validation-rule.js";

export type X12ValidationOptions = {
  /**
   * Specifies a list of validation rules to apply during EDI document processing. These rules can
   * include code list modifications, element length constraints, and element requirement changes.
   */
  validationRules?: X12ValidationRule[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const x12ValidationOptionsSchema: Schema<X12ValidationOptions> = s.object<X12ValidationOptions>(
  {
    validationRules: s.optional(s.array(s.lazy(() => x12ValidationRuleSchema))),
  },
  { additionalProperties: s.json() },
);
