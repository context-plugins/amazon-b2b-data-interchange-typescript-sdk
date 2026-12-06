import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteTransformerRequest = {
  /** Specifies the system-assigned unique identifier for the transformer. */
  transformerId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteTransformerRequestSchema: Schema<DeleteTransformerRequest> =
  s.object<DeleteTransformerRequest>(
    {
      transformerId: s.string(),
    },
    { additionalProperties: s.json() },
  );
