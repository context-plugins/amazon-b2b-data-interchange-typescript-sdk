import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TestParsingResponse = {
  /**
   * Returns the contents of the input file being tested, parsed according to the specified EDI
   * (electronic data interchange) type.
   */
  parsedFileContent: string;
  /**
   * Returns an array of parsed file contents when the input file is split according to the
   * specified split options. Each element in the array represents a separate split file's parsed
   * content.
   */
  parsedSplitFileContents?: string[];
  /**
   * Returns an array of validation messages generated during EDI validation. These messages provide
   * detailed information about validation errors, warnings, or confirmations based on the
   * configured X12 validation rules such as element length constraints, code list validations, and
   * element requirement checks. This field is populated when the TestParsing API validates EDI
   * documents.
   */
  validationMessages?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const testParsingResponseSchema: Schema<TestParsingResponse> = s.object<TestParsingResponse>(
  {
    parsedFileContent: s.string(),
    parsedSplitFileContents: s.optional(s.array(s.string())),
    validationMessages: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
