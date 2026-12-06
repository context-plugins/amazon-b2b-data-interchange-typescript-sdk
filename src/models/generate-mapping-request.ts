import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  mappingTypeGenerateMappingRequestSchema,
  type MappingTypeGenerateMappingRequest,
} from "./mapping-type-generate-mapping-request.js";

export type GenerateMappingRequest = {
  /**
   * Provide the contents of a sample X12 EDI file, either in JSON or XML format, to use as a
   * starting point for the mapping.
   */
  inputFileContent: string;
  /**
   * Provide the contents of a sample X12 EDI file, either in JSON or XML format, to use as a target
   * for the mapping.
   */
  outputFileContent: string;
  /** Specify the mapping type: either JSONATA or XSLT. */
  mappingType: MappingTypeGenerateMappingRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const generateMappingRequestSchema: Schema<GenerateMappingRequest> = s.object<GenerateMappingRequest>(
  {
    inputFileContent: s.string(),
    outputFileContent: s.string(),
    mappingType: mappingTypeGenerateMappingRequestSchema,
  },
  { additionalProperties: s.json() },
);
