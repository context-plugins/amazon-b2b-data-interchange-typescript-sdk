import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { transformerSummarySchema, type TransformerSummary } from "./transformer-summary.js";

export type ListTransformersResponse = {
  /**
   * Returns an array of one or more transformer objects. For each transformer, a TransformerSummary
   * object is returned. The TransformerSummary contains all the details for a specific transformer.
   */
  transformers: TransformerSummary[];
  /**
   * When additional results are obtained from the command, a NextToken parameter is returned in the
   * output. You can then pass the NextToken parameter in a subsequent command to continue listing
   * additional resources.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listTransformersResponseSchema: Schema<ListTransformersResponse> =
  s.object<ListTransformersResponse>(
    {
      transformers: s.array(s.lazy(() => transformerSummarySchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
