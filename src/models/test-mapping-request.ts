import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { fileFormatNotusedSchema, type FileFormatNotused } from "./file-format-notused.js";

export type TestMappingRequest = {
  /**
   * Specify the contents of the EDI (electronic data interchange) XML or JSON file that is used as
   * input for the transform.
   */
  inputFileContent: string;
  /**
   * Specifies the mapping template for the transformer. This template is used to map the parsed EDI
   * file using JSONata or XSLT. This parameter is available for backwards compatibility. Use the
   * Mapping data type instead.
   */
  mappingTemplate: string;
  /**
   * Specifies that the currently supported file formats for EDI transformations are JSON and XML.
   */
  fileFormat: FileFormatNotused;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const testMappingRequestSchema: Schema<TestMappingRequest> = s.object<TestMappingRequest>(
  {
    inputFileContent: s.string(),
    mappingTemplate: s.string(),
    fileFormat: fileFormatNotusedSchema,
  },
  { additionalProperties: s.json() },
);
