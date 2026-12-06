import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAwsB2BDataInterchangeTestingApiSchema,
  type XAmzTargetAwsB2BDataInterchangeTestingApi,
} from "../models/xamz-target-aws-b2-bdata-interchange-testing-api.js";
import {
  xAmzTargetGenerateMappingSchema,
  type XAmzTargetGenerateMapping,
} from "../models/xamz-target-generate-mapping.js";
import {
  xAmzTargetTestConversionSchema,
  type XAmzTargetTestConversion,
} from "../models/xamz-target-test-conversion.js";
import {
  xAmzTargetTestMappingSchema,
  type XAmzTargetTestMapping,
} from "../models/xamz-target-test-mapping.js";
import {
  xAmzTargetTestParsingSchema,
  type XAmzTargetTestParsing,
} from "../models/xamz-target-test-parsing.js";
import type { Servers } from "../servers.js";

export class Testing {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Starter Mapping Template
   *
   * @remarks
   * Amazon Web Services B2B Data Interchange uses a mapping template in JSONata or XSLT format to
   * transform a customer input file into a JSON or XML file that can be converted to EDI. If you
   * provide a sample EDI file with the same structure as the EDI files that you wish to generate,
   * then the service can generate a mapping template. The starter template contains placeholder
   * values which you can replace with JSONata or XSLT expressions to take data from your input file
   * and insert it into the JSON or XML file that is used to generate the EDI. If you do not provide
   * a sample EDI file, then the service can generate a mapping template based on the EDI settings
   * in the templateDetails parameter. Currently, we only support generating a template that can
   * generate the input to produce an Outbound X12 EDI file.
   *
   * @returns Success
   *
   * @throws {@link Testing.CreateStarterMappingTemplateError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonB2BDataInterchangeError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  createStarterMappingTemplate(
    request: Testing.CreateStarterMappingTemplateRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Testing.CreateStarterMappingTemplateError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateStarterMappingTemplate"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAwsB2BDataInterchangeTestingApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Testing.CreateStarterMappingTemplateError,
      },
      options,
    );
  }

  /**
   * Generate Mapping
   *
   * @remarks
   * Takes sample input and output documents and uses Amazon Bedrock to generate a mapping
   * automatically. Depending on the accuracy and other factors, you can then edit the mapping for
   * your needs. Before you can use the AI-assisted feature for Amazon Web Services B2B Data
   * Interchange you must enable models in Amazon Bedrock. For details, see AI-assisted template
   * mapping prerequisites in the Amazon Web Services B2B Data Interchange User guide. To generate a
   * mapping, perform the following steps: Start with an X12 EDI document to use as the input. Call
   * TestMapping using your EDI document. Use the output from the TestMapping operation as either
   * input or output for your GenerateMapping call, along with your sample file.
   *
   * @returns Success
   *
   * @throws {@link Testing.GenerateMappingError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonB2BDataInterchangeError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  generateMapping(
    request: Testing.GenerateMappingRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Testing.GenerateMappingError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GenerateMapping"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGenerateMappingSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Testing.GenerateMappingError,
      },
      options,
    );
  }

  /**
   * Test Conversion
   *
   * @remarks
   * This operation mimics the latter half of a typical Outbound EDI request. It takes an input
   * JSON/XML in the B2Bi shape as input, converts it to an X12 EDI string, and return that string.
   *
   * @returns Success
   *
   * @throws {@link Testing.TestConversionError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonB2BDataInterchangeError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  testConversion(
    request: Testing.TestConversionRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Testing.TestConversionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#TestConversion"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetTestConversionSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Testing.TestConversionError,
      },
      options,
    );
  }

  /**
   * Test Mapping
   *
   * @remarks
   * Maps the input file according to the provided template file. The API call downloads the file
   * contents from the Amazon S3 location, and passes the contents in as a string, to the
   * inputFileContent parameter.
   *
   * @returns Success
   *
   * @throws {@link Testing.TestMappingError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonB2BDataInterchangeError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  testMapping(
    request: Testing.TestMappingRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Testing.TestMappingError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#TestMapping"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetTestMappingSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Testing.TestMappingError,
      },
      options,
    );
  }

  /**
   * Test Parsing
   *
   * @remarks
   * Parses the input EDI (electronic data interchange) file. The input file has a file size limit
   * of 250 KB.
   *
   * @returns Success
   *
   * @throws {@link Testing.TestParsingError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonB2BDataInterchangeError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  testParsing(
    request: Testing.TestParsingRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Testing.TestParsingError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#TestParsing"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetTestParsingSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Testing.TestParsingError,
      },
      options,
    );
  }
}

export namespace Testing {
  export type CreateStarterMappingTemplateRequestParams = {
    xAmzTarget: XAmzTargetAwsB2BDataInterchangeTestingApi;
  };

  export class CreateStarterMappingTemplateError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateStarterMappingTemplateError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GenerateMappingRequestParams = {
    xAmzTarget: XAmzTargetGenerateMapping;
  };

  export class GenerateMappingError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GenerateMappingError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type TestConversionRequestParams = {
    xAmzTarget: XAmzTargetTestConversion;
  };

  export class TestConversionError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<TestConversionError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type TestMappingRequestParams = {
    xAmzTarget: XAmzTargetTestMapping;
  };

  export class TestMappingError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<TestMappingError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type TestParsingRequestParams = {
    xAmzTarget: XAmzTargetTestParsing;
  };

  export class TestParsingError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<TestParsingError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
