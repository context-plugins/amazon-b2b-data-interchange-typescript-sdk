import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { x12InboundEdiOptionsSchema, type X12InboundEdiOptions } from "./x12-inbound-edi-options.js";

export type InboundEdiOptions = {
  x12?: X12InboundEdiOptions;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const inboundEdiOptionsSchema: Schema<InboundEdiOptions> = s.object<InboundEdiOptions>(
  {
    x12: s.optional(s.lazy(() => x12InboundEdiOptionsSchema)),
  },
  { additionalProperties: s.json() },
);
