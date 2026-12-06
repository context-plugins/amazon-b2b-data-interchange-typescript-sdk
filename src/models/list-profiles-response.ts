import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { profileSummarySchema, type ProfileSummary } from "./profile-summary.js";

export type ListProfilesResponse = {
  /** Returns an array of ProfileSummary objects. */
  profiles: ProfileSummary[];
  /**
   * When additional results are obtained from the command, a NextToken parameter is returned in the
   * output. You can then pass the NextToken parameter in a subsequent command to continue listing
   * additional resources.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listProfilesResponseSchema: Schema<ListProfilesResponse> = s.object<ListProfilesResponse>(
  {
    profiles: s.array(s.lazy(() => profileSummarySchema)),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
