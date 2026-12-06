import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ediTypeSchema, type EdiType } from "./edi-type.js";
import { fileFormatNotusedSchema, type FileFormatNotused } from "./file-format-notused.js";
import { inputConversionSchema, type InputConversion } from "./input-conversion.js";
import { mappingSchema, type Mapping } from "./mapping.js";
import { outputConversionSchema, type OutputConversion } from "./output-conversion.js";
import { sampleDocumentsSchema, type SampleDocuments } from "./sample-documents.js";
import {
  statusUpdateTransformerRequestSchema,
  type StatusUpdateTransformerRequest,
} from "./status-update-transformer-request.js";

export type UpdateTransformerRequest = {
  /** Specifies the system-assigned unique identifier for the transformer. */
  transformerId: string;
  /** Specify a new name for the transformer, if you want to update it. */
  name?: string;
  /**
   * Specifies the transformer's status. You can update the state of the transformer from inactive
   * to active.
   */
  status?: StatusUpdateTransformerRequest;
  /**
   * Specifies that the currently supported file formats for EDI transformations are JSON and XML.
   */
  fileFormat?: FileFormatNotused;
  /**
   * Specifies the mapping template for the transformer. This template is used to map the parsed EDI
   * file using JSONata or XSLT. This parameter is available for backwards compatibility. Use the
   * Mapping data type instead.
   */
  mappingTemplate?: string;
  /** Exactly one member is set. */
  ediType?: EdiType;
  /**
   * Specifies a sample EDI document that is used by a transformer as a guide for processing the EDI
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

export const updateTransformerRequestSchema: Schema<UpdateTransformerRequest> =
  s.object<UpdateTransformerRequest>(
    {
      transformerId: s.string(),
      name: s.optional(s.string()),
      status: s.optional(s.lazy(() => statusUpdateTransformerRequestSchema)),
      fileFormat: s.optional(s.lazy(() => fileFormatNotusedSchema)),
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
