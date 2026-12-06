import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies the method used for wrapping lines in the EDI output. Valid values: SEGMENT: Wraps by
 * segment. ONE_LINE: Indicates that the entire content is on a single line. When you specify
 * ONE_LINE, do not provide either the line length nor the line terminator value. LINE_LENGTH: Wraps
 * by character count, as specified by lineLength value.
 */
export const WrapBy = {
  Segment: "SEGMENT",
  OneLine: "ONE_LINE",
  LineLength: "LINE_LENGTH",
} as const;
export type WrapBy = (typeof WrapBy)[keyof typeof WrapBy] | (string & {});

export const wrapBySchema: EnumSchema<WrapBy> = s.enumOf<WrapBy>(WrapBy);
