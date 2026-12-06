import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies whether technical acknowledgments (TA1) should be generated for incoming X12
 * interchanges. Valid values are DO_NOT_GENERATE and GENERATE_ALL_SEGMENTS and.
 */
export const TechnicalAcknowledgment = {
  DoNotGenerate: "DO_NOT_GENERATE",
  GenerateAllSegments: "GENERATE_ALL_SEGMENTS",
} as const;
export type TechnicalAcknowledgment =
  | (typeof TechnicalAcknowledgment)[keyof typeof TechnicalAcknowledgment]
  | (string & {});

export const technicalAcknowledgmentSchema: EnumSchema<TechnicalAcknowledgment> =
  s.enumOf<TechnicalAcknowledgment>(TechnicalAcknowledgment);
