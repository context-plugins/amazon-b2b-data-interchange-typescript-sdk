<!-- Generated file — do not edit; regenerated with the SDK. -->

# Profiles — operations

Accessor: `client.profiles` · Source: `src/resources/profiles.ts` · 5 operations · Request and error types: namespace `Profiles`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-b2b-data-interchange`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createProfile

- **Signature**: `createProfile(request: Profiles.CreateProfileRequestParams, options?: RequestOptions): ApiPromise<undefined, Profiles.CreateProfileError>`
- **Wire**: `POST /#CreateProfile`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonB2BDataInterchangeError` with `kind: "api"`, an instance of `Profiles.CreateProfileError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error402"` [402] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Profiles.CreateProfileRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAwsB2BDataInterchangeProfilesApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAwsB2BDataInterchangeProfilesApi` | `xAmzTargetAwsB2BDataInterchangeProfilesApiSchema` | `src/models/xamz-target-aws-b2-bdata-interchange-profiles-api.ts` |

### deleteProfile

- **Signature**: `deleteProfile(request: Profiles.DeleteProfileRequestParams, options?: RequestOptions): ApiPromise<undefined, Profiles.DeleteProfileError>`
- **Wire**: `POST /#DeleteProfile`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonB2BDataInterchangeError` with `kind: "api"`, an instance of `Profiles.DeleteProfileError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Profiles.DeleteProfileRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteProfile` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteProfile` | `xAmzTargetDeleteProfileSchema` | `src/models/xamz-target-delete-profile.ts` |

### getProfile

- **Signature**: `getProfile(request: Profiles.GetProfileRequestParams, options?: RequestOptions): ApiPromise<undefined, Profiles.GetProfileError>`
- **Wire**: `POST /#GetProfile`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonB2BDataInterchangeError` with `kind: "api"`, an instance of `Profiles.GetProfileError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Profiles.GetProfileRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetProfile` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetProfile` | `xAmzTargetGetProfileSchema` | `src/models/xamz-target-get-profile.ts` |

### listProfiles

- **Signature**: `listProfiles(request: Profiles.ListProfilesRequestParams, options?: RequestOptions): ApiPromise<undefined, Profiles.ListProfilesError>`
- **Wire**: `POST /#ListProfiles`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonB2BDataInterchangeError` with `kind: "api"`, an instance of `Profiles.ListProfilesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Profiles.ListProfilesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListProfiles` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListProfiles` | `xAmzTargetListProfilesSchema` | `src/models/xamz-target-list-profiles.ts` |

### updateProfile

- **Signature**: `updateProfile(request: Profiles.UpdateProfileRequestParams, options?: RequestOptions): ApiPromise<undefined, Profiles.UpdateProfileError>`
- **Wire**: `POST /#UpdateProfile`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonB2BDataInterchangeError` with `kind: "api"`, an instance of `Profiles.UpdateProfileError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error402"` [402] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Profiles.UpdateProfileRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateProfile` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateProfile` | `xAmzTargetUpdateProfileSchema` | `src/models/xamz-target-update-profile.ts` |

