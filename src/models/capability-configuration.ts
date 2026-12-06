import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ediConfigurationSchema, type EdiConfiguration } from "./edi-configuration.js";

/** Exactly one member is set. */
export type CapabilityConfiguration = {
  edi?: EdiConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const capabilityConfigurationSchema: Schema<CapabilityConfiguration> =
  s.object<CapabilityConfiguration>(
    {
      edi: s.optional(s.lazy(() => ediConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
