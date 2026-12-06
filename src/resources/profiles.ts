import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAwsB2BDataInterchangeProfilesApiSchema,
  type XAmzTargetAwsB2BDataInterchangeProfilesApi,
} from "../models/xamz-target-aws-b2-bdata-interchange-profiles-api.js";
import {
  xAmzTargetDeleteProfileSchema,
  type XAmzTargetDeleteProfile,
} from "../models/xamz-target-delete-profile.js";
import { xAmzTargetGetProfileSchema, type XAmzTargetGetProfile } from "../models/xamz-target-get-profile.js";
import {
  xAmzTargetListProfilesSchema,
  type XAmzTargetListProfiles,
} from "../models/xamz-target-list-profiles.js";
import {
  xAmzTargetUpdateProfileSchema,
  type XAmzTargetUpdateProfile,
} from "../models/xamz-target-update-profile.js";
import type { Servers } from "../servers.js";

export class Profiles {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Profile
   *
   * @remarks
   * Creates a customer profile. You can have up to five customer profiles, each representing a
   * distinct private network. A profile is the mechanism used to create the concept of a private
   * network.
   *
   * @returns Success
   *
   * @throws {@link Profiles.CreateProfileError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonB2BDataInterchangeError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  createProfile(
    request: Profiles.CreateProfileRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Profiles.CreateProfileError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateProfile"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAwsB2BDataInterchangeProfilesApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Profiles.CreateProfileError,
      },
      options,
    );
  }

  /**
   * Delete Profile
   *
   * @remarks
   * Deletes the specified profile. A profile is the mechanism used to create the concept of a
   * private network.
   *
   * @returns Success
   *
   * @throws {@link Profiles.DeleteProfileError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonB2BDataInterchangeError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  deleteProfile(
    request: Profiles.DeleteProfileRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Profiles.DeleteProfileError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteProfile"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteProfileSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Profiles.DeleteProfileError,
      },
      options,
    );
  }

  /**
   * Get Profile
   *
   * @remarks
   * Retrieves the details for the profile specified by the profile ID. A profile is the mechanism
   * used to create the concept of a private network.
   *
   * @returns Success
   *
   * @throws {@link Profiles.GetProfileError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonB2BDataInterchangeError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getProfile(
    request: Profiles.GetProfileRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Profiles.GetProfileError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetProfile"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetProfileSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Profiles.GetProfileError,
      },
      options,
    );
  }

  /**
   * List Profiles
   *
   * @remarks
   * Lists the profiles associated with your Amazon Web Services account for your current or
   * specified region. A profile is the mechanism used to create the concept of a private network.
   *
   * @returns Success
   *
   * @throws {@link Profiles.ListProfilesError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonB2BDataInterchangeError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listProfiles(
    request: Profiles.ListProfilesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Profiles.ListProfilesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListProfiles"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListProfilesSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Profiles.ListProfilesError,
      },
      options,
    );
  }

  /**
   * Update Profile
   *
   * @remarks
   * Updates the specified parameters for a profile. A profile is the mechanism used to create the
   * concept of a private network.
   *
   * @returns Success
   *
   * @throws {@link Profiles.UpdateProfileError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonB2BDataInterchangeError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  updateProfile(
    request: Profiles.UpdateProfileRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Profiles.UpdateProfileError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateProfile"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateProfileSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Profiles.UpdateProfileError,
      },
      options,
    );
  }
}

export namespace Profiles {
  export type CreateProfileRequestParams = {
    xAmzTarget: XAmzTargetAwsB2BDataInterchangeProfilesApi;
  };

  export class CreateProfileError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error402", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateProfileError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 402, kind: "error402", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteProfileRequestParams = {
    xAmzTarget: XAmzTargetDeleteProfile;
  };

  export class DeleteProfileError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteProfileError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetProfileRequestParams = {
    xAmzTarget: XAmzTargetGetProfile;
  };

  export class GetProfileError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetProfileError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListProfilesRequestParams = {
    xAmzTarget: XAmzTargetListProfiles;
  };

  export class ListProfilesError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListProfilesError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UpdateProfileRequestParams = {
    xAmzTarget: XAmzTargetUpdateProfile;
  };

  export class UpdateProfileError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error402", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateProfileError> = [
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
