import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ediTypeSchema, type EdiType } from "./edi-type.js";
import { fileFormatVariantEmppdpSchema, type FileFormatVariantEmppdp } from "./file-format-variant-emppdp.js";
import { inputConversionSchema, type InputConversion } from "./input-conversion.js";
import { mappingSchema, type Mapping } from "./mapping.js";
import { outputConversionSchema, type OutputConversion } from "./output-conversion.js";
import { sampleDocumentsSchema, type SampleDocuments } from "./sample-documents.js";
import { statusSchema, type Status } from "./status.js";

export type UpdateTransformerResponse = {
  /** Returns the system-assigned unique identifier for the transformer. */
  transformerId: string;
  /**
   * Returns an Amazon Resource Name (ARN) for a specific Amazon Web Services resource, such as a
   * capability, partnership, profile, or transformer.
   */
  transformerArn: string;
  /** Returns the name of the transformer. */
  name: string;
  /**
   * Returns the state of the newly created transformer. The transformer can be either active or
   * inactive. For the transformer to be used in a capability, its status must active.
   */
  status: Status;
  /** Returns a timestamp for creation date and time of the transformer. */
  createdAt: Date;
  /** Returns a timestamp for last time the transformer was modified. */
  modifiedAt: Date;
  /** Returns that the currently supported file formats for EDI transformations are JSON and XML. */
  fileFormat?: FileFormatVariantEmppdp;
  /**
   * Returns the mapping template for the transformer. This template is used to map the parsed EDI
   * file using JSONata or XSLT.
   */
  mappingTemplate?: string;
  /** Exactly one member is set. */
  ediType?: EdiType;
  /**
   * Returns a sample EDI document that is used by a transformer as a guide for processing the EDI
   * data.
   */
  sampleDocument?: string;
  inputConversion?: InputConversion;
  mapping?: Mapping;
  outputConversion?: OutputConversion;
  sampleDocuments?: SampleDocuments;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateTransformerResponseSchema: Schema<UpdateTransformerResponse> =
  s.object<UpdateTransformerResponse>(
    {
      transformerId: s.string(),
      transformerArn: s.string(),
      name: s.string(),
      status: statusSchema,
      createdAt: s.dateTime(),
      modifiedAt: s.dateTime(),
      fileFormat: s.optional(s.lazy(() => fileFormatVariantEmppdpSchema)),
      mappingTemplate: s.optional(s.string()),
      ediType: s.optional(s.lazy(() => ediTypeSchema)),
      sampleDocument: s.optional(s.string()),
      inputConversion: s.optional(s.lazy(() => inputConversionSchema)),
      mapping: s.optional(s.lazy(() => mappingSchema)),
      outputConversion: s.optional(s.lazy(() => outputConversionSchema)),
      sampleDocuments: s.optional(s.lazy(() => sampleDocumentsSchema)),
    },
    { additionalProperties: s.json() },
  );
