import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { capabilitySummarySchema, type CapabilitySummary } from "./capability-summary.js";

export type ListCapabilitiesResponse = {
  /** Returns one or more capabilities associated with this partnership. */
  capabilities: CapabilitySummary[];
  /**
   * When additional results are obtained from the command, a NextToken parameter is returned in the
   * output. You can then pass the NextToken parameter in a subsequent command to continue listing
   * additional resources.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listCapabilitiesResponseSchema: Schema<ListCapabilitiesResponse> =
  s.object<ListCapabilitiesResponse>(
    {
      capabilities: s.array(s.lazy(() => capabilitySummarySchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
