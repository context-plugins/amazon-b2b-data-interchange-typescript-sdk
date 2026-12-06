import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UntagResourceRequest = {
  /**
   * Specifies an Amazon Resource Name (ARN) for a specific Amazon Web Services resource, such as a
   * capability, partnership, profile, or transformer.
   */
  resourceArn: string;
  /**
   * Specifies the key-value pairs assigned to ARNs that you can use to group and search for
   * resources by type. You can attach this metadata to resources (capabilities, partnerships, and
   * so on) for any purpose.
   */
  tagKeys: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const untagResourceRequestSchema: Schema<UntagResourceRequest> = s.object<UntagResourceRequest>(
  {
    resourceArn: s.string(),
    tagKeys: s.array(s.string()),
    _keysMap: {
      resourceArn: "ResourceARN",
      tagKeys: "TagKeys",
    },
  },
  { additionalProperties: s.json() },
);
