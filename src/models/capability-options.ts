import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { inboundEdiOptionsSchema, type InboundEdiOptions } from "./inbound-edi-options.js";
import { outboundEdiOptionsSchema, type OutboundEdiOptions } from "./outbound-edi-options.js";

export type CapabilityOptions = {
  /** Exactly one member is set. */
  outboundEdi?: OutboundEdiOptions;
  inboundEdi?: InboundEdiOptions;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const capabilityOptionsSchema: Schema<CapabilityOptions> = s.object<CapabilityOptions>(
  {
    outboundEdi: s.optional(s.lazy(() => outboundEdiOptionsSchema)),
    inboundEdi: s.optional(s.lazy(() => inboundEdiOptionsSchema)),
  },
  { additionalProperties: s.json() },
);
