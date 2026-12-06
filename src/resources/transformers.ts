import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAwsB2BDataInterchangeTransformersApiSchema,
  type XAmzTargetAwsB2BDataInterchangeTransformersApi,
} from "../models/xamz-target-aws-b2-bdata-interchange-transformers-api.js";
import {
  xAmzTargetDeleteTransformerSchema,
  type XAmzTargetDeleteTransformer,
} from "../models/xamz-target-delete-transformer.js";
import {
  xAmzTargetGetTransformerJobSchema,
  type XAmzTargetGetTransformerJob,
} from "../models/xamz-target-get-transformer-job.js";
import {
  xAmzTargetGetTransformerSchema,
  type XAmzTargetGetTransformer,
} from "../models/xamz-target-get-transformer.js";
import {
  xAmzTargetListTransformersSchema,
  type XAmzTargetListTransformers,
} from "../models/xamz-target-list-transformers.js";
import {
  xAmzTargetStartTransformerJobSchema,
  type XAmzTargetStartTransformerJob,
} from "../models/xamz-target-start-transformer-job.js";
import {
  xAmzTargetUpdateTransformerSchema,
  type XAmzTargetUpdateTransformer,
} from "../models/xamz-target-update-transformer.js";
import type { Servers } from "../servers.js";

export class Transformers {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Transformer
   *
   * @remarks
   * Creates a transformer. Amazon Web Services B2B Data Interchange currently supports two
   * scenarios: Inbound EDI: the Amazon Web Services customer receives an EDI file from their
   * trading partner. Amazon Web Services B2B Data Interchange converts this EDI file into a JSON or
   * XML file with a service-defined structure. A mapping template provided by the customer, in
   * JSONata or XSLT format, is optionally applied to this file to produce a JSON or XML file with
   * the structure the customer requires. Outbound EDI: the Amazon Web Services customer has a JSON
   * or XML file containing data that they wish to use in an EDI file. A mapping template, provided
   * by the customer (in either JSONata or XSLT format) is applied to this file to generate a JSON
   * or XML file in the service-defined structure. This file is then converted to an EDI file. The
   * following fields are provided for backwards compatibility only: fileFormat, mappingTemplate,
   * ediType, and sampleDocument. Use the mapping data type in place of mappingTemplate and
   * fileFormat Use the sampleDocuments data type in place of sampleDocument Use either the
   * inputConversion or outputConversion in place of ediType
   *
   * @returns Success
   *
   * @throws {@link Transformers.CreateTransformerError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonB2BDataInterchangeError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  createTransformer(
    request: Transformers.CreateTransformerRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Transformers.CreateTransformerError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateTransformer"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAwsB2BDataInterchangeTransformersApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Transformers.CreateTransformerError,
      },
      options,
    );
  }

  /**
   * Delete Transformer
   *
   * @remarks
   * Deletes the specified transformer. A transformer can take an EDI file as input and transform it
   * into a JSON-or XML-formatted document. Alternatively, a transformer can take a JSON-or
   * XML-formatted document as input and transform it into an EDI file.
   *
   * @returns Success
   *
   * @throws {@link Transformers.DeleteTransformerError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonB2BDataInterchangeError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  deleteTransformer(
    request: Transformers.DeleteTransformerRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Transformers.DeleteTransformerError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteTransformer"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteTransformerSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Transformers.DeleteTransformerError,
      },
      options,
    );
  }

  /**
   * Get Transformer
   *
   * @remarks
   * Retrieves the details for the transformer specified by the transformer ID. A transformer can
   * take an EDI file as input and transform it into a JSON-or XML-formatted document.
   * Alternatively, a transformer can take a JSON-or XML-formatted document as input and transform
   * it into an EDI file.
   *
   * @returns Success
   *
   * @throws {@link Transformers.GetTransformerError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonB2BDataInterchangeError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getTransformer(
    request: Transformers.GetTransformerRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Transformers.GetTransformerError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetTransformer"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetTransformerSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Transformers.GetTransformerError,
      },
      options,
    );
  }

  /**
   * Get Transformer Job
   *
   * @remarks
   * Returns the details of the transformer run, based on the Transformer job ID. If 30 days have
   * elapsed since your transformer job was started, the system deletes it. So, if you run
   * GetTransformerJob and supply a transformerId and transformerJobId for a job that was started
   * more than 30 days previously, you receive a 404 response.
   *
   * @returns Success
   *
   * @throws {@link Transformers.GetTransformerJobError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonB2BDataInterchangeError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getTransformerJob(
    request: Transformers.GetTransformerJobRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Transformers.GetTransformerJobError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetTransformerJob"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetTransformerJobSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Transformers.GetTransformerJobError,
      },
      options,
    );
  }

  /**
   * List Transformers
   *
   * @remarks
   * Lists the available transformers. A transformer can take an EDI file as input and transform it
   * into a JSON-or XML-formatted document. Alternatively, a transformer can take a JSON-or
   * XML-formatted document as input and transform it into an EDI file.
   *
   * @returns Success
   *
   * @throws {@link Transformers.ListTransformersError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonB2BDataInterchangeError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listTransformers(
    request: Transformers.ListTransformersRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Transformers.ListTransformersError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListTransformers"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListTransformersSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Transformers.ListTransformersError,
      },
      options,
    );
  }

  /**
   * Start Transformer Job
   *
   * @remarks
   * Runs a job, using a transformer, to parse input EDI (electronic data interchange) file into the
   * output structures used by Amazon Web Services B2B Data Interchange. If you only want to
   * transform EDI (electronic data interchange) documents, you don't need to create profiles,
   * partnerships or capabilities. Just create and configure a transformer, and then run the
   * StartTransformerJob API to process your files. The system stores transformer jobs for 30 days.
   * During that period, you can run GetTransformerJob and supply its transformerId and
   * transformerJobId to return details of the job.
   *
   * @returns Success
   *
   * @throws {@link Transformers.StartTransformerJobError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonB2BDataInterchangeError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  startTransformerJob(
    request: Transformers.StartTransformerJobRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Transformers.StartTransformerJobError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#StartTransformerJob"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetStartTransformerJobSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Transformers.StartTransformerJobError,
      },
      options,
    );
  }

  /**
   * Update Transformer
   *
   * @remarks
   * Updates the specified parameters for a transformer. A transformer can take an EDI file as input
   * and transform it into a JSON-or XML-formatted document. Alternatively, a transformer can take a
   * JSON-or XML-formatted document as input and transform it into an EDI file.
   *
   * @returns Success
   *
   * @throws {@link Transformers.UpdateTransformerError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonB2BDataInterchangeError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  updateTransformer(
    request: Transformers.UpdateTransformerRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Transformers.UpdateTransformerError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateTransformer"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateTransformerSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Transformers.UpdateTransformerError,
      },
      options,
    );
  }
}

export namespace Transformers {
  export type CreateTransformerRequestParams = {
    xAmzTarget: XAmzTargetAwsB2BDataInterchangeTransformersApi;
  };

  export class CreateTransformerError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error402", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateTransformerError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 402, kind: "error402", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteTransformerRequestParams = {
    xAmzTarget: XAmzTargetDeleteTransformer;
  };

  export class DeleteTransformerError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteTransformerError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetTransformerRequestParams = {
    xAmzTarget: XAmzTargetGetTransformer;
  };

  export class GetTransformerError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetTransformerError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetTransformerJobRequestParams = {
    xAmzTarget: XAmzTargetGetTransformerJob;
  };

  export class GetTransformerJobError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetTransformerJobError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListTransformersRequestParams = {
    xAmzTarget: XAmzTargetListTransformers;
  };

  export class ListTransformersError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListTransformersError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type StartTransformerJobRequestParams = {
    xAmzTarget: XAmzTargetStartTransformerJob;
  };

  export class StartTransformerJobError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartTransformerJobError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UpdateTransformerRequestParams = {
    xAmzTarget: XAmzTargetUpdateTransformer;
  };

  export class UpdateTransformerError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error402", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateTransformerError> = [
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
