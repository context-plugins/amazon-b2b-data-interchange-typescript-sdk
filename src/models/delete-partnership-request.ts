import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeletePartnershipRequest = {
  /** Specifies the unique, system-generated identifier for a partnership. */
  partnershipId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deletePartnershipRequestSchema: Schema<DeletePartnershipRequest> =
  s.object<DeletePartnershipRequest>(
    {
      partnershipId: s.string(),
    },
    { additionalProperties: s.json() },
  );
