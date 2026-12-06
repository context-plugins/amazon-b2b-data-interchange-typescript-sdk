import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type X12InterchangeControlHeaders = {
  /**
   * Located at position ISA-05 in the header. Qualifier for the sender ID. Together, the ID and
   * qualifier uniquely identify the sending trading partner.
   */
  senderIdQualifier?: string;
  /**
   * Located at position ISA-06 in the header. This value (along with the senderIdQualifier)
   * identifies the sender of the interchange.
   */
  senderId?: string;
  /**
   * Located at position ISA-07 in the header. Qualifier for the receiver ID. Together, the ID and
   * qualifier uniquely identify the receiving trading partner.
   */
  receiverIdQualifier?: string;
  /**
   * Located at position ISA-08 in the header. This value (along with the receiverIdQualifier)
   * identifies the intended recipient of the interchange.
   */
  receiverId?: string;
  /**
   * Located at position ISA-11 in the header. This string makes it easier when you need to group
   * similar adjacent element values together without using extra segments. This parameter is only
   * honored for version greater than 401 (VERSION_4010 and higher). For versions less than 401,
   * this field is called StandardsId, in which case our service sets the value to U.
   */
  repetitionSeparator?: string;
  /**
   * Located at position ISA-14 in the header. The value "1" indicates that the sender is requesting
   * an interchange acknowledgment at receipt of the interchange. The value "0" is used otherwise.
   */
  acknowledgmentRequestedCode?: string;
  /**
   * Located at position ISA-15 in the header. Specifies how this interchange is being used: T
   * indicates this interchange is for testing. P indicates this interchange is for production. I
   * indicates this interchange is informational.
   */
  usageIndicatorCode?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const x12InterchangeControlHeadersSchema: Schema<X12InterchangeControlHeaders> =
  s.object<X12InterchangeControlHeaders>(
    {
      senderIdQualifier: s.optional(s.string()),
      senderId: s.optional(s.string()),
      receiverIdQualifier: s.optional(s.string()),
      receiverId: s.optional(s.string()),
      repetitionSeparator: s.optional(s.string()),
      acknowledgmentRequestedCode: s.optional(s.string()),
      usageIndicatorCode: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
