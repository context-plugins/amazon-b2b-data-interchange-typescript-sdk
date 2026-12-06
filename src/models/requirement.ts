import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies the requirement status for the element at the specified position. Valid values are
 * OPTIONAL (the element may be omitted) or MANDATORY (the element must be present).
 */
export const Requirement = {
  Optional: "OPTIONAL",
  Mandatory: "MANDATORY",
} as const;
export type Requirement = (typeof Requirement)[keyof typeof Requirement] | (string & {});

export const requirementSchema: EnumSchema<Requirement> = s.enumOf<Requirement>(Requirement);
