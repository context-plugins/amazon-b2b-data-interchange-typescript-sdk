import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specify the mapping type: either JSONATA or XSLT. */
export const MappingTypeGenerateMappingRequest = {
  Jsonata: "JSONATA",
  Xslt: "XSLT",
} as const;
export type MappingTypeGenerateMappingRequest =
  | (typeof MappingTypeGenerateMappingRequest)[keyof typeof MappingTypeGenerateMappingRequest]
  | (string & {});

export const mappingTypeGenerateMappingRequestSchema: EnumSchema<MappingTypeGenerateMappingRequest> =
  s.enumOf<MappingTypeGenerateMappingRequest>(MappingTypeGenerateMappingRequest);
