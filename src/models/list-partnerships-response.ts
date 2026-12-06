import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { partnershipSummarySchema, type PartnershipSummary } from "./partnership-summary.js";

export type ListPartnershipsResponse = {
  /** Specifies a list of your partnerships. */
  partnerships: PartnershipSummary[];
  /**
   * When additional results are obtained from the command, a NextToken parameter is returned in the
   * output. You can then pass the NextToken parameter in a subsequent command to continue listing
   * additional resources.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listPartnershipsResponseSchema: Schema<ListPartnershipsResponse> =
  s.object<ListPartnershipsResponse>(
    {
      partnerships: s.array(s.lazy(() => partnershipSummarySchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
