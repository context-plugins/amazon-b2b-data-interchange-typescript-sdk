import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TestConversionResponse = {
  /** Returns the converted file content. */
  convertedFileContent: string;
  /**
   * Returns an array of validation messages that Amazon Web Services B2B Data Interchange generates
   * during the conversion process. These messages include both standard EDI validation results and
   * custom validation messages when custom validation rules are configured. Custom validation
   * messages provide detailed feedback on element length constraints, code list validations, and
   * element requirement checks applied during the outbound EDI generation process.
   */
  validationMessages?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const testConversionResponseSchema: Schema<TestConversionResponse> = s.object<TestConversionResponse>(
  {
    convertedFileContent: s.string(),
    validationMessages: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
