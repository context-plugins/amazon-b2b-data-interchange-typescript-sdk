import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { fileFormatSchema, type FileFormat } from "./file-format.js";
import { inputFileSourceSchema, type InputFileSource } from "./input-file-source.js";

export type ConversionSource = {
  /** The format for the input file: either JSON or XML. */
  fileFormat: FileFormat;
  /** Exactly one member is set. */
  inputFile: InputFileSource;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const conversionSourceSchema: Schema<ConversionSource> = s.object<ConversionSource>(
  {
    fileFormat: fileFormatSchema,
    inputFile: inputFileSourceSchema,
  },
  { additionalProperties: s.json() },
);
