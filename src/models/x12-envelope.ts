import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { wrapOptionsSchema, type WrapOptions } from "./wrap-options.js";
import { x12OutboundEdiHeadersSchema, type X12OutboundEdiHeaders } from "./x12-outbound-edi-headers.js";

export type X12Envelope = {
  common?: X12OutboundEdiHeaders;
  wrapOptions?: WrapOptions;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const x12EnvelopeSchema: Schema<X12Envelope> = s.object<X12Envelope>(
  {
    common: s.optional(s.lazy(() => x12OutboundEdiHeadersSchema)),
    wrapOptions: s.optional(s.lazy(() => wrapOptionsSchema)),
  },
  { additionalProperties: s.json() },
);
