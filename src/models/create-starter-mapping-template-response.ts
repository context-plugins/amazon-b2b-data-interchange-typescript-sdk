import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateStarterMappingTemplateResponse = {
  /** Returns a string that represents the mapping template. */
  mappingTemplate: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createStarterMappingTemplateResponseSchema: Schema<CreateStarterMappingTemplateResponse> =
  s.object<CreateStarterMappingTemplateResponse>(
    {
      mappingTemplate: s.string(),
    },
    { additionalProperties: s.json() },
  );
