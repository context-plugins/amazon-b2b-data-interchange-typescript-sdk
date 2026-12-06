import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SampleDocumentKeys = {
  /** An array of keys for your input sample documents. */
  input?: string;
  /** An array of keys for your output sample documents. */
  output?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sampleDocumentKeysSchema: Schema<SampleDocumentKeys> = s.object<SampleDocumentKeys>(
  {
    input: s.optional(s.string()),
    output: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
