import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { capabilityConfigurationSchema, type CapabilityConfiguration } from "./capability-configuration.js";
import { s3LocationSchema, type S3Location } from "./s3-location.js";
import { tagSchema, type Tag } from "./tag.js";

export type CreateCapabilityRequest = {
  /** Specifies the name of the capability, used to identify it. */
  name: string;
  /** Specifies the type of the capability. Currently, only edi is supported. @default "edi" */
  type?: "edi";
  /** Exactly one member is set. */
  configuration: CapabilityConfiguration;
  /**
   * Specifies one or more locations in Amazon S3, each specifying an EDI document that can be used
   * with this capability. Each item contains the name of the bucket and the key, to identify the
   * document's location.
   */
  instructionsDocuments?: S3Location[];
  /** Reserved for future use. */
  clientToken?: string;
  /**
   * Specifies the key-value pairs assigned to ARNs that you can use to group and search for
   * resources by type. You can attach this metadata to resources (capabilities, partnerships, and
   * so on) for any purpose.
   */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createCapabilityRequestSchema: Schema<CreateCapabilityRequest> =
  s.object<CreateCapabilityRequest>(
    {
      name: s.string(),
      type: s.defaulted(s.literal("edi"), "edi"),
      configuration: capabilityConfigurationSchema,
      instructionsDocuments: s.optional(s.array(s.lazy(() => s3LocationSchema))),
      clientToken: s.optional(s.string()),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
    },
    { additionalProperties: s.json() },
  );
