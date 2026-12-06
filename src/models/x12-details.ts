import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { transactionSetSchema, type TransactionSet } from "./transaction-set.js";
import { versionSchema, type Version } from "./version.js";

export type X12Details = {
  /**
   * Returns an enumerated type where each value identifies an X12 transaction set. Transaction sets
   * are maintained by the X12 Accredited Standards Committee.
   */
  transactionSet?: TransactionSet;
  /** Returns the version to use for the specified X12 transaction set. */
  version?: Version;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const x12DetailsSchema: Schema<X12Details> = s.object<X12Details>(
  {
    transactionSet: s.optional(s.lazy(() => transactionSetSchema)),
    version: s.optional(s.lazy(() => versionSchema)),
  },
  { additionalProperties: s.json() },
);
