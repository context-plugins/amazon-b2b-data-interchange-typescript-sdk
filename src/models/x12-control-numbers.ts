import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type X12ControlNumbers = {
  /**
   * Specifies the starting interchange control number (ISA13) to use for X12 EDI generation. This
   * number is incremented for each new interchange. For the ISA (interchange) envelope, Amazon Web
   * Services B2B Data Interchange generates an interchange control number that is unique for the
   * ISA05 and ISA06 (sender) &amp; ISA07 and ISA08 (receiver) combination.
   */
  startingInterchangeControlNumber?: number;
  /**
   * Specifies the starting functional group control number (GS06) to use for X12 EDI generation.
   * This number is incremented for each new functional group. For the GS (functional group)
   * envelope, Amazon Web Services B2B Data Interchange generates a functional group control number
   * that is unique to the sender ID, receiver ID, and functional identifier code combination.
   */
  startingFunctionalGroupControlNumber?: number;
  /**
   * Specifies the starting transaction set control number (ST02) to use for X12 EDI generation.
   * This number is incremented for each new transaction set.
   */
  startingTransactionSetControlNumber?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const x12ControlNumbersSchema: Schema<X12ControlNumbers> = s.object<X12ControlNumbers>(
  {
    startingInterchangeControlNumber: s.optional(s.int()),
    startingFunctionalGroupControlNumber: s.optional(s.int()),
    startingTransactionSetControlNumber: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
