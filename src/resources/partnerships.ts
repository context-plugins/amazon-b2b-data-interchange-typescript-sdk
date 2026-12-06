import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAwsB2BDataInterchangePartnershipsApiSchema,
  type XAmzTargetAwsB2BDataInterchangePartnershipsApi,
} from "../models/xamz-target-aws-b2-bdata-interchange-partnerships-api.js";
import {
  xAmzTargetDeletePartnershipSchema,
  type XAmzTargetDeletePartnership,
} from "../models/xamz-target-delete-partnership.js";
import {
  xAmzTargetGetPartnershipSchema,
  type XAmzTargetGetPartnership,
} from "../models/xamz-target-get-partnership.js";
import {
  xAmzTargetListPartnershipsSchema,
  type XAmzTargetListPartnerships,
} from "../models/xamz-target-list-partnerships.js";
import {
  xAmzTargetUpdatePartnershipSchema,
  type XAmzTargetUpdatePartnership,
} from "../models/xamz-target-update-partnership.js";
import type { Servers } from "../servers.js";

export class Partnerships {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Partnership
   *
   * @remarks
   * Creates a partnership between a customer and a trading partner, based on the supplied
   * parameters. A partnership represents the connection between you and your trading partner. It
   * ties together a profile and one or more trading capabilities.
   *
   * @returns Success
   *
   * @throws {@link Partnerships.CreatePartnershipError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonB2BDataInterchangeError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  createPartnership(
    request: Partnerships.CreatePartnershipRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Partnerships.CreatePartnershipError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreatePartnership"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAwsB2BDataInterchangePartnershipsApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Partnerships.CreatePartnershipError,
      },
      options,
    );
  }

  /**
   * Delete Partnership
   *
   * @remarks
   * Deletes the specified partnership. A partnership represents the connection between you and your
   * trading partner. It ties together a profile and one or more trading capabilities.
   *
   * @returns Success
   *
   * @throws {@link Partnerships.DeletePartnershipError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonB2BDataInterchangeError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  deletePartnership(
    request: Partnerships.DeletePartnershipRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Partnerships.DeletePartnershipError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeletePartnership"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeletePartnershipSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Partnerships.DeletePartnershipError,
      },
      options,
    );
  }

  /**
   * Get Partnership
   *
   * @remarks
   * Retrieves the details for a partnership, based on the partner and profile IDs specified. A
   * partnership represents the connection between you and your trading partner. It ties together a
   * profile and one or more trading capabilities.
   *
   * @returns Success
   *
   * @throws {@link Partnerships.GetPartnershipError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonB2BDataInterchangeError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getPartnership(
    request: Partnerships.GetPartnershipRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Partnerships.GetPartnershipError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetPartnership"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetPartnershipSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Partnerships.GetPartnershipError,
      },
      options,
    );
  }

  /**
   * List Partnerships
   *
   * @remarks
   * Lists the partnerships associated with your Amazon Web Services account for your current or
   * specified region. A partnership represents the connection between you and your trading partner.
   * It ties together a profile and one or more trading capabilities.
   *
   * @returns Success
   *
   * @throws {@link Partnerships.ListPartnershipsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonB2BDataInterchangeError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listPartnerships(
    request: Partnerships.ListPartnershipsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Partnerships.ListPartnershipsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListPartnerships"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListPartnershipsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Partnerships.ListPartnershipsError,
      },
      options,
    );
  }

  /**
   * Update Partnership
   *
   * @remarks
   * Updates some of the parameters for a partnership between a customer and trading partner. A
   * partnership represents the connection between you and your trading partner. It ties together a
   * profile and one or more trading capabilities.
   *
   * @returns Success
   *
   * @throws {@link Partnerships.UpdatePartnershipError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonB2BDataInterchangeError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  updatePartnership(
    request: Partnerships.UpdatePartnershipRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Partnerships.UpdatePartnershipError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdatePartnership"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdatePartnershipSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Partnerships.UpdatePartnershipError,
      },
      options,
    );
  }
}

export namespace Partnerships {
  export type CreatePartnershipRequestParams = {
    xAmzTarget: XAmzTargetAwsB2BDataInterchangePartnershipsApi;
  };

  export class CreatePartnershipError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error402", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreatePartnershipError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 402, kind: "error402", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeletePartnershipRequestParams = {
    xAmzTarget: XAmzTargetDeletePartnership;
  };

  export class DeletePartnershipError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeletePartnershipError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetPartnershipRequestParams = {
    xAmzTarget: XAmzTargetGetPartnership;
  };

  export class GetPartnershipError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetPartnershipError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListPartnershipsRequestParams = {
    xAmzTarget: XAmzTargetListPartnerships;
  };

  export class ListPartnershipsError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListPartnershipsError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UpdatePartnershipRequestParams = {
    xAmzTarget: XAmzTargetUpdatePartnership;
  };

  export class UpdatePartnershipError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error402", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdatePartnershipError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 402, kind: "error402", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
