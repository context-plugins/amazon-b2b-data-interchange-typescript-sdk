import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TestMappingResponse = {
  /**
   * Returns a string for the mapping that can be used to identify the mapping. Similar to a
   * fingerprint
   */
  mappedFileContent: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const testMappingResponseSchema: Schema<TestMappingResponse> = s.object<TestMappingResponse>(
  {
    mappedFileContent: s.string(),
  },
  { additionalProperties: s.json() },
);
