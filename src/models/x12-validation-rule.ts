import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  x12CodeListValidationRuleSchema,
  type X12CodeListValidationRule,
} from "./x12-code-list-validation-rule.js";
import {
  x12ElementLengthValidationRuleSchema,
  type X12ElementLengthValidationRule,
} from "./x12-element-length-validation-rule.js";
import {
  x12ElementRequirementValidationRuleSchema,
  type X12ElementRequirementValidationRule,
} from "./x12-element-requirement-validation-rule.js";

/** Exactly one member is set. */
export type X12ValidationRule = {
  codeListValidationRule?: X12CodeListValidationRule;
  elementLengthValidationRule?: X12ElementLengthValidationRule;
  elementRequirementValidationRule?: X12ElementRequirementValidationRule;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const x12ValidationRuleSchema: Schema<X12ValidationRule> = s.object<X12ValidationRule>(
  {
    codeListValidationRule: s.optional(s.lazy(() => x12CodeListValidationRuleSchema)),
    elementLengthValidationRule: s.optional(s.lazy(() => x12ElementLengthValidationRuleSchema)),
    elementRequirementValidationRule: s.optional(s.lazy(() => x12ElementRequirementValidationRuleSchema)),
  },
  { additionalProperties: s.json() },
);
