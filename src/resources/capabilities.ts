import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetDeleteCapabilitySchema,
  type XAmzTargetDeleteCapability,
} from "../models/xamz-target-delete-capability.js";
import {
  xAmzTargetGetCapabilitySchema,
  type XAmzTargetGetCapability,
} from "../models/xamz-target-get-capability.js";
import {
  xAmzTargetListCapabilitiesSchema,
  type XAmzTargetListCapabilities,
} from "../models/xamz-target-list-capabilities.js";
import {
  xAmzTargetUpdateCapabilitySchema,
  type XAmzTargetUpdateCapability,
} from "../models/xamz-target-update-capability.js";
import { xAmzTargetSchema, type XAmzTarget } from "../models/xamz-target.js";
import type { Servers } from "../servers.js";

export class Capabilities {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Capability
   *
   * @remarks
   * Instantiates a capability based on the specified parameters. A trading capability contains the
   * information required to transform incoming EDI documents into JSON or XML outputs.
   *
   * @returns Success
   *
   * @throws {@link Capabilities.CreateCapabilityError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonB2BDataInterchangeError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  createCapability(
    request: Capabilities.CreateCapabilityRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Capabilities.CreateCapabilityError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateCapability"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Capabilities.CreateCapabilityError,
      },
      options,
    );
  }

  /**
   * Delete Capability
   *
   * @remarks
   * Deletes the specified capability. A trading capability contains the information required to
   * transform incoming EDI documents into JSON or XML outputs.
   *
   * @returns Success
   *
   * @throws {@link Capabilities.DeleteCapabilityError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonB2BDataInterchangeError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  deleteCapability(
    request: Capabilities.DeleteCapabilityRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Capabilities.DeleteCapabilityError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteCapability"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteCapabilitySchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Capabilities.DeleteCapabilityError,
      },
      options,
    );
  }

  /**
   * Get Capability
   *
   * @remarks
   * Retrieves the details for the specified capability. A trading capability contains the
   * information required to transform incoming EDI documents into JSON or XML outputs.
   *
   * @returns Success
   *
   * @throws {@link Capabilities.GetCapabilityError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonB2BDataInterchangeError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getCapability(
    request: Capabilities.GetCapabilityRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Capabilities.GetCapabilityError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetCapability"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetCapabilitySchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Capabilities.GetCapabilityError,
      },
      options,
    );
  }

  /**
   * List Capabilities
   *
   * @remarks
   * Lists the capabilities associated with your Amazon Web Services account for your current or
   * specified region. A trading capability contains the information required to transform incoming
   * EDI documents into JSON or XML outputs.
   *
   * @returns Success
   *
   * @throws {@link Capabilities.ListCapabilitiesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonB2BDataInterchangeError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listCapabilities(
    request: Capabilities.ListCapabilitiesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Capabilities.ListCapabilitiesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListCapabilities"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListCapabilitiesSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Capabilities.ListCapabilitiesError,
      },
      options,
    );
  }

  /**
   * Update Capability
   *
   * @remarks
   * Updates some of the parameters for a capability, based on the specified parameters. A trading
   * capability contains the information required to transform incoming EDI documents into JSON or
   * XML outputs.
   *
   * @returns Success
   *
   * @throws {@link Capabilities.UpdateCapabilityError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonB2BDataInterchangeError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  updateCapability(
    request: Capabilities.UpdateCapabilityRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Capabilities.UpdateCapabilityError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateCapability"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateCapabilitySchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Capabilities.UpdateCapabilityError,
      },
      options,
    );
  }
}

export namespace Capabilities {
  export type CreateCapabilityRequestParams = {
    xAmzTarget: XAmzTarget;
  };

  export class CreateCapabilityError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error402", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateCapabilityError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 402, kind: "error402", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteCapabilityRequestParams = {
    xAmzTarget: XAmzTargetDeleteCapability;
  };

  export class DeleteCapabilityError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteCapabilityError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetCapabilityRequestParams = {
    xAmzTarget: XAmzTargetGetCapability;
  };

  export class GetCapabilityError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCapabilityError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListCapabilitiesRequestParams = {
    xAmzTarget: XAmzTargetListCapabilities;
  };

  export class ListCapabilitiesError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListCapabilitiesError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UpdateCapabilityRequestParams = {
    xAmzTarget: XAmzTargetUpdateCapability;
  };

  export class UpdateCapabilityError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error402", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateCapabilityError> = [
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
