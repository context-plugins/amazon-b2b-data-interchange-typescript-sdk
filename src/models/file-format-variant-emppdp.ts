import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Returns that the currently supported file formats for EDI transformations are JSON and XML. */
export const FileFormatVariantEmppdp = {
  Xml: "XML",
  Json: "JSON",
  NotUsed: "NOT_USED",
} as const;
export type FileFormatVariantEmppdp =
  | (typeof FileFormatVariantEmppdp)[keyof typeof FileFormatVariantEmppdp]
  | (string & {});

export const fileFormatVariantEmppdpSchema: EnumSchema<FileFormatVariantEmppdp> =
  s.enumOf<FileFormatVariantEmppdp>(FileFormatVariantEmppdp);
