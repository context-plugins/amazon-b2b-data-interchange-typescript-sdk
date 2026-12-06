import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { capabilityConfigurationSchema, type CapabilityConfiguration } from "./capability-configuration.js";
import { s3LocationSchema, type S3Location } from "./s3-location.js";

export type UpdateCapabilityResponse = {
  /** Returns a system-assigned unique identifier for the capability. */
  capabilityId: string;
  /**
   * Returns an Amazon Resource Name (ARN) for a specific Amazon Web Services resource, such as a
   * capability, partnership, profile, or transformer.
   */
  capabilityArn: string;
  /** Returns the name of the capability, used to identify it. */
  name: string;
  /** Returns the type of the capability. Currently, only edi is supported. @default "edi" */
  type?: "edi";
  /** Exactly one member is set. */
  configuration: CapabilityConfiguration;
  /**
   * Returns one or more locations in Amazon S3, each specifying an EDI document that can be used
   * with this capability. Each item contains the name of the bucket and the key, to identify the
   * document's location.
   */
  instructionsDocuments?: S3Location[];
  /** Returns a timestamp for creation date and time of the capability. */
  createdAt: Date;
  /** Returns a timestamp for last time the capability was modified. */
  modifiedAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateCapabilityResponseSchema: Schema<UpdateCapabilityResponse> =
  s.object<UpdateCapabilityResponse>(
    {
      capabilityId: s.string(),
      capabilityArn: s.string(),
      name: s.string(),
      type: s.defaulted(s.literal("edi"), "edi"),
      configuration: capabilityConfigurationSchema,
      instructionsDocuments: s.optional(s.array(s.lazy(() => s3LocationSchema))),
      createdAt: s.dateTime(),
      modifiedAt: s.optional(s.dateTime()),
    },
    { additionalProperties: s.json() },
  );
