import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListProfilesRequest = {
  /**
   * When additional results are obtained from the command, a NextToken parameter is returned in the
   * output. You can then pass the NextToken parameter in a subsequent command to continue listing
   * additional resources.
   */
  nextToken?: string;
  /** Specifies the maximum number of profiles to return. */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listProfilesRequestSchema: Schema<ListProfilesRequest> = s.object<ListProfilesRequest>(
  {
    nextToken: s.optional(s.string()),
    maxResults: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
