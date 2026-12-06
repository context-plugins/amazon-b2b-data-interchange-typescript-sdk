import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type X12FunctionalGroupHeaders = {
  /**
   * A value representing the code used to identify the party transmitting a message, at position
   * GS-02.
   */
  applicationSenderCode?: string;
  /**
   * A value representing the code used to identify the party receiving a message, at position
   * GS-03.
   */
  applicationReceiverCode?: string;
  /** A code that identifies the issuer of the standard, at position GS-07. */
  responsibleAgencyCode?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const x12FunctionalGroupHeadersSchema: Schema<X12FunctionalGroupHeaders> =
  s.object<X12FunctionalGroupHeaders>(
    {
      applicationSenderCode: s.optional(s.string()),
      applicationReceiverCode: s.optional(s.string()),
      responsibleAgencyCode: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
