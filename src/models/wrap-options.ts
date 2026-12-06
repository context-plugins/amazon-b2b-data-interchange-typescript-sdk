import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { lineTerminatorSchema, type LineTerminator } from "./line-terminator.js";
import { wrapBySchema, type WrapBy } from "./wrap-by.js";

export type WrapOptions = {
  /**
   * Specifies the method used for wrapping lines in the EDI output. Valid values: SEGMENT: Wraps by
   * segment. ONE_LINE: Indicates that the entire content is on a single line. When you specify
   * ONE_LINE, do not provide either the line length nor the line terminator value. LINE_LENGTH:
   * Wraps by character count, as specified by lineLength value.
   */
  wrapBy: WrapBy;
  /**
   * Specifies the character sequence used to terminate lines when wrapping. Valid values: CRLF:
   * carriage return and line feed LF: line feed) CR: carriage return
   */
  lineTerminator?: LineTerminator;
  /**
   * Specifies the maximum length of a line before wrapping occurs. This value is used when wrapBy
   * is set to LINE_LENGTH.
   */
  lineLength?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const wrapOptionsSchema: Schema<WrapOptions> = s.object<WrapOptions>(
  {
    wrapBy: wrapBySchema,
    lineTerminator: s.optional(s.lazy(() => lineTerminatorSchema)),
    lineLength: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
