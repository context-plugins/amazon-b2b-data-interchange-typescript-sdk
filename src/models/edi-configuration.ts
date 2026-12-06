import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { capabilityDirectionSchema, type CapabilityDirection } from "./capability-direction.js";
import { ediTypeSchema, type EdiType } from "./edi-type.js";
import { s3LocationSchema, type S3Location } from "./s3-location.js";

export type EdiConfiguration = {
  /** Specifies whether this is capability is for inbound or outbound transformations. */
  capabilityDirection?: CapabilityDirection;
  /** Exactly one member is set. */
  type: EdiType;
  inputLocation: S3Location;
  outputLocation: S3Location;
  /** Returns the system-assigned unique identifier for the transformer. */
  transformerId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ediConfigurationSchema: Schema<EdiConfiguration> = s.object<EdiConfiguration>(
  {
    capabilityDirection: s.optional(s.lazy(() => capabilityDirectionSchema)),
    type: ediTypeSchema,
    inputLocation: s3LocationSchema,
    outputLocation: s3LocationSchema,
    transformerId: s.string(),
  },
  { additionalProperties: s.json() },
);
