import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { mappingTypeSchema, type MappingType } from "./mapping-type.js";
import { s3LocationSchema, type S3Location } from "./s3-location.js";
import { templateDetailsSchema, type TemplateDetails } from "./template-details.js";

export type CreateStarterMappingTemplateRequest = {
  outputSampleLocation?: S3Location;
  /** Specify the format for the mapping template: either JSONATA or XSLT. */
  mappingType: MappingType;
  /** Exactly one member is set. */
  templateDetails: TemplateDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createStarterMappingTemplateRequestSchema: Schema<CreateStarterMappingTemplateRequest> =
  s.object<CreateStarterMappingTemplateRequest>(
    {
      outputSampleLocation: s.optional(s.lazy(() => s3LocationSchema)),
      mappingType: mappingTypeSchema,
      templateDetails: templateDetailsSchema,
    },
    { additionalProperties: s.json() },
  );
