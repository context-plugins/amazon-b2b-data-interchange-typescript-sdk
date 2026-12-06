import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { gs05TimeFormatSchema, type Gs05TimeFormat } from "./gs05-time-format.js";
import { x12ControlNumbersSchema, type X12ControlNumbers } from "./x12-control-numbers.js";
import { x12DelimitersSchema, type X12Delimiters } from "./x12-delimiters.js";
import {
  x12FunctionalGroupHeadersSchema,
  type X12FunctionalGroupHeaders,
} from "./x12-functional-group-headers.js";
import {
  x12InterchangeControlHeadersSchema,
  type X12InterchangeControlHeaders,
} from "./x12-interchange-control-headers.js";

export type X12OutboundEdiHeaders = {
  interchangeControlHeaders?: X12InterchangeControlHeaders;
  functionalGroupHeaders?: X12FunctionalGroupHeaders;
  delimiters?: X12Delimiters;
  /**
   * Specifies whether or not to validate the EDI for this X12 object: TRUE or FALSE. When enabled,
   * this performs both standard EDI validation and applies any configured custom validation rules
   * including element length constraints, code list validations, and element requirement checks.
   * Validation results are returned in the response validation messages.
   */
  validateEdi?: boolean;
  controlNumbers?: X12ControlNumbers;
  gs05TimeFormat?: Gs05TimeFormat;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const x12OutboundEdiHeadersSchema: Schema<X12OutboundEdiHeaders> = s.object<X12OutboundEdiHeaders>(
  {
    interchangeControlHeaders: s.optional(s.lazy(() => x12InterchangeControlHeadersSchema)),
    functionalGroupHeaders: s.optional(s.lazy(() => x12FunctionalGroupHeadersSchema)),
    delimiters: s.optional(s.lazy(() => x12DelimitersSchema)),
    validateEdi: s.optional(s.boolean()),
    controlNumbers: s.optional(s.lazy(() => x12ControlNumbersSchema)),
    gs05TimeFormat: s.optional(s.lazy(() => gs05TimeFormatSchema)),
  },
  { additionalProperties: s.json() },
);
