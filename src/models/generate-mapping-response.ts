import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GenerateMappingResponse = {
  /** Returns a mapping template based on your inputs. */
  mappingTemplate: string;
  /** Returns a percentage that estimates the accuracy of the generated mapping. */
  mappingAccuracy?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const generateMappingResponseSchema: Schema<GenerateMappingResponse> =
  s.object<GenerateMappingResponse>(
    {
      mappingTemplate: s.string(),
      mappingAccuracy: s.optional(s.float64()),
    },
    { additionalProperties: s.json() },
  );
