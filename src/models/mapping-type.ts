import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specify the format for the mapping template: either JSONATA or XSLT. */
export const MappingType = {
  Jsonata: "JSONATA",
  Xslt: "XSLT",
} as const;
export type MappingType = (typeof MappingType)[keyof typeof MappingType] | (string & {});

export const mappingTypeSchema: EnumSchema<MappingType> = s.enumOf<MappingType>(MappingType);
