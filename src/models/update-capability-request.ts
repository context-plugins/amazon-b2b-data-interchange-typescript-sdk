import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { capabilityConfigurationSchema, type CapabilityConfiguration } from "./capability-configuration.js";
import { s3LocationSchema, type S3Location } from "./s3-location.js";

export type UpdateCapabilityRequest = {
  /** Specifies a system-assigned unique identifier for the capability. */
  capabilityId: string;
  /** Specifies a new name for the capability, to replace the existing name. */
  name?: string;
  /** Exactly one member is set. */
  configuration?: CapabilityConfiguration;
  /**
   * Specifies one or more locations in Amazon S3, each specifying an EDI document that can be used
   * with this capability. Each item contains the name of the bucket and the key, to identify the
   * document's location.
   */
  instructionsDocuments?: S3Location[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateCapabilityRequestSchema: Schema<UpdateCapabilityRequest> =
  s.object<UpdateCapabilityRequest>(
    {
      capabilityId: s.string(),
      name: s.optional(s.string()),
      configuration: s.optional(s.lazy(() => capabilityConfigurationSchema)),
      instructionsDocuments: s.optional(s.array(s.lazy(() => s3LocationSchema))),
    },
    { additionalProperties: s.json() },
  );
