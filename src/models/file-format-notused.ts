import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specifies that the currently supported file formats for EDI transformations are JSON and XML. */
export const FileFormatNotused = {
  Xml: "XML",
  Json: "JSON",
  NotUsed: "NOT_USED",
} as const;
export type FileFormatNotused = (typeof FileFormatNotused)[keyof typeof FileFormatNotused] | (string & {});

export const fileFormatNotusedSchema: EnumSchema<FileFormatNotused> =
  s.enumOf<FileFormatNotused>(FileFormatNotused);
