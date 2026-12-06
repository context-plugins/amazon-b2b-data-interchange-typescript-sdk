import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies whether functional acknowledgments (997/999) should be generated for incoming X12
 * transactions. Valid values are DO_NOT_GENERATE, GENERATE_ALL_SEGMENTS and
 * GENERATE_WITHOUT_TRANSACTION_SET_RESPONSE_LOOP. If you choose
 * GENERATE_WITHOUT_TRANSACTION_SET_RESPONSE_LOOP, Amazon Web Services B2B Data Interchange skips
 * the AK2_Loop when generating an acknowledgment document.
 */
export const FunctionalAcknowledgment = {
  DoNotGenerate: "DO_NOT_GENERATE",
  GenerateAllSegments: "GENERATE_ALL_SEGMENTS",
  GenerateWithoutTransactionSetResponseLoop: "GENERATE_WITHOUT_TRANSACTION_SET_RESPONSE_LOOP",
} as const;
export type FunctionalAcknowledgment =
  | (typeof FunctionalAcknowledgment)[keyof typeof FunctionalAcknowledgment]
  | (string & {});

export const functionalAcknowledgmentSchema: EnumSchema<FunctionalAcknowledgment> =
  s.enumOf<FunctionalAcknowledgment>(FunctionalAcknowledgment);
