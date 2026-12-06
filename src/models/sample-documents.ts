import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sampleDocumentKeysSchema, type SampleDocumentKeys } from "./sample-document-keys.js";

export type SampleDocuments = {
  /** Contains the Amazon S3 bucket that is used to hold your sample documents. */
  bucketName: string;
  /**
   * Contains an array of the Amazon S3 keys used to identify the location for your sample
   * documents.
   */
  keys: SampleDocumentKeys[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sampleDocumentsSchema: Schema<SampleDocuments> = s.object<SampleDocuments>(
  {
    bucketName: s.string(),
    keys: s.array(s.lazy(() => sampleDocumentKeysSchema)),
  },
  { additionalProperties: s.json() },
);
