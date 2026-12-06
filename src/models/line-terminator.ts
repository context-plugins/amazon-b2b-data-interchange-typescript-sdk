import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies the character sequence used to terminate lines when wrapping. Valid values: CRLF:
 * carriage return and line feed LF: line feed) CR: carriage return
 */
export const LineTerminator = {
  Crlf: "CRLF",
  Lf: "LF",
  Cr: "CR",
} as const;
export type LineTerminator = (typeof LineTerminator)[keyof typeof LineTerminator] | (string & {});

export const lineTerminatorSchema: EnumSchema<LineTerminator> = s.enumOf<LineTerminator>(LineTerminator);
