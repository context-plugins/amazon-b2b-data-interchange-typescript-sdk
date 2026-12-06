import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  functionalAcknowledgmentSchema,
  type FunctionalAcknowledgment,
} from "./functional-acknowledgment.js";
import { technicalAcknowledgmentSchema, type TechnicalAcknowledgment } from "./technical-acknowledgment.js";

export type X12AcknowledgmentOptions = {
  /**
   * Specifies whether functional acknowledgments (997/999) should be generated for incoming X12
   * transactions. Valid values are DO_NOT_GENERATE, GENERATE_ALL_SEGMENTS and
   * GENERATE_WITHOUT_TRANSACTION_SET_RESPONSE_LOOP. If you choose
   * GENERATE_WITHOUT_TRANSACTION_SET_RESPONSE_LOOP, Amazon Web Services B2B Data Interchange skips
   * the AK2_Loop when generating an acknowledgment document.
   */
  functionalAcknowledgment: FunctionalAcknowledgment;
  /**
   * Specifies whether technical acknowledgments (TA1) should be generated for incoming X12
   * interchanges. Valid values are DO_NOT_GENERATE and GENERATE_ALL_SEGMENTS and.
   */
  technicalAcknowledgment: TechnicalAcknowledgment;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const x12AcknowledgmentOptionsSchema: Schema<X12AcknowledgmentOptions> =
  s.object<X12AcknowledgmentOptions>(
    {
      functionalAcknowledgment: functionalAcknowledgmentSchema,
      technicalAcknowledgment: technicalAcknowledgmentSchema,
    },
    { additionalProperties: s.json() },
  );
