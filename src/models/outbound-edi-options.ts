import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { x12EnvelopeSchema, type X12Envelope } from "./x12-envelope.js";

/** Exactly one member is set. */
export type OutboundEdiOptions = {
  x12?: X12Envelope;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const outboundEdiOptionsSchema: Schema<OutboundEdiOptions> = s.object<OutboundEdiOptions>(
  {
    x12: s.optional(s.lazy(() => x12EnvelopeSchema)),
  },
  { additionalProperties: s.json() },
);
