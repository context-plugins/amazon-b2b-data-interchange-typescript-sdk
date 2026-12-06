import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetTransformerJobRequest = {
  /** Specifies the unique, system-generated identifier for a transformer run. */
  transformerJobId: string;
  /** Specifies the system-assigned unique identifier for the transformer. */
  transformerId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getTransformerJobRequestSchema: Schema<GetTransformerJobRequest> =
  s.object<GetTransformerJobRequest>(
    {
      transformerJobId: s.string(),
      transformerId: s.string(),
    },
    { additionalProperties: s.json() },
  );
