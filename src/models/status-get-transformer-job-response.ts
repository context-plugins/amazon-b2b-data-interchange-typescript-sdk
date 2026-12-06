import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Returns the current state of the transformer job, either running, succeeded, or failed. */
export const StatusGetTransformerJobResponse = {
  Running: "running",
  Succeeded: "succeeded",
  Failed: "failed",
} as const;
export type StatusGetTransformerJobResponse =
  | (typeof StatusGetTransformerJobResponse)[keyof typeof StatusGetTransformerJobResponse]
  | (string & {});

export const statusGetTransformerJobResponseSchema: EnumSchema<StatusGetTransformerJobResponse> =
  s.enumOf<StatusGetTransformerJobResponse>(StatusGetTransformerJobResponse);
