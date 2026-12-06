import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies the transformer's status. You can update the state of the transformer from inactive to
 * active.
 */
export const StatusUpdateTransformerRequest = {
  Active: "active",
  Inactive: "inactive",
} as const;
export type StatusUpdateTransformerRequest =
  | (typeof StatusUpdateTransformerRequest)[keyof typeof StatusUpdateTransformerRequest]
  | (string & {});

export const statusUpdateTransformerRequestSchema: EnumSchema<StatusUpdateTransformerRequest> =
  s.enumOf<StatusUpdateTransformerRequest>(StatusUpdateTransformerRequest);
