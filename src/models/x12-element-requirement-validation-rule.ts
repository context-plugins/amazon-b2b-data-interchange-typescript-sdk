import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { requirementSchema, type Requirement } from "./requirement.js";

export type X12ElementRequirementValidationRule = {
  /**
   * Specifies the position of the element within an X12 segment for which the requirement status
   * will be modified. The format follows the pattern of segment identifier followed by element
   * position (e.g., "ST-01" for the first element of the ST segment).
   */
  elementPosition: string;
  /**
   * Specifies the requirement status for the element at the specified position. Valid values are
   * OPTIONAL (the element may be omitted) or MANDATORY (the element must be present).
   */
  requirement: Requirement;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const x12ElementRequirementValidationRuleSchema: Schema<X12ElementRequirementValidationRule> =
  s.object<X12ElementRequirementValidationRule>(
    {
      elementPosition: s.string(),
      requirement: requirementSchema,
    },
    { additionalProperties: s.json() },
  );
