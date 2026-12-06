import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  x12AcknowledgmentOptionsSchema,
  type X12AcknowledgmentOptions,
} from "./x12-acknowledgment-options.js";

export type X12InboundEdiOptions = {
  acknowledgmentOptions?: X12AcknowledgmentOptions;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const x12InboundEdiOptionsSchema: Schema<X12InboundEdiOptions> = s.object<X12InboundEdiOptions>(
  {
    acknowledgmentOptions: s.optional(s.lazy(() => x12AcknowledgmentOptionsSchema)),
  },
  { additionalProperties: s.json() },
);
