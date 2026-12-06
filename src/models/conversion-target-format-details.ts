import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { x12DetailsSchema, type X12Details } from "./x12-details.js";

/** Exactly one member is set. */
export type ConversionTargetFormatDetails = {
  x12?: X12Details;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const conversionTargetFormatDetailsSchema: Schema<ConversionTargetFormatDetails> =
  s.object<ConversionTargetFormatDetails>(
    {
      x12: s.optional(s.lazy(() => x12DetailsSchema)),
    },
    { additionalProperties: s.json() },
  );
