import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ServiceQuotaExceededExceptionError = {
  message: string;
  /** The ID for the resource that exceeded the quota, which caused the exception. */
  resourceId: string;
  /**
   * The resource type (profile, partnership, transformer, or capability) that exceeded the quota,
   * which caused the exception.
   */
  resourceType: string;
  /** The code responsible for exceeding the quota, which caused the exception. */
  serviceCode: string;
  /** The quota that was exceeded, which caused the exception. */
  quotaCode: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const serviceQuotaExceededExceptionErrorSchema: Schema<ServiceQuotaExceededExceptionError> =
  s.object<ServiceQuotaExceededExceptionError>(
    {
      message: s.string(),
      resourceId: s.string(),
      resourceType: s.string(),
      serviceCode: s.string(),
      quotaCode: s.string(),
    },
    { additionalProperties: s.json() },
  );
