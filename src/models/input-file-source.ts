import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Exactly one member is set. */
export type InputFileSource = {
  /** Specify the input contents, as a string, for the source of an outbound transformation. */
  fileContent?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const inputFileSourceSchema: Schema<InputFileSource> = s.object<InputFileSource>(
  {
    fileContent: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
