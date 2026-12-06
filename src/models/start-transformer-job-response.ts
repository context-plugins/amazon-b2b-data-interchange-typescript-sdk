import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StartTransformerJobResponse = {
  /** Returns the unique, system-generated identifier for a transformer run. */
  transformerJobId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startTransformerJobResponseSchema: Schema<StartTransformerJobResponse> =
  s.object<StartTransformerJobResponse>(
    {
      transformerJobId: s.string(),
    },
    { additionalProperties: s.json() },
  );
