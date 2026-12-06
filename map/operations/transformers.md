<!-- Generated file — do not edit; regenerated with the SDK. -->

# Transformers — operations

Accessor: `client.transformers` · Source: `src/resources/transformers.ts` · 7 operations · Request and error types: namespace `Transformers`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-b2b-data-interchange`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createTransformer

- **Signature**: `createTransformer(request: Transformers.CreateTransformerRequestParams, options?: RequestOptions): ApiPromise<undefined, Transformers.CreateTransformerError>`
- **Wire**: `POST /#CreateTransformer`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonB2BDataInterchangeError` with `kind: "api"`, an instance of `Transformers.CreateTransformerError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error402"` [402] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Transformers.CreateTransformerRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAwsB2BDataInterchangeTransformersApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAwsB2BDataInterchangeTransformersApi` | `xAmzTargetAwsB2BDataInterchangeTransformersApiSchema` | `src/models/xamz-target-aws-b2-bdata-interchange-transformers-api.ts` |

### deleteTransformer

- **Signature**: `deleteTransformer(request: Transformers.DeleteTransformerRequestParams, options?: RequestOptions): ApiPromise<undefined, Transformers.DeleteTransformerError>`
- **Wire**: `POST /#DeleteTransformer`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonB2BDataInterchangeError` with `kind: "api"`, an instance of `Transformers.DeleteTransformerError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Transformers.DeleteTransformerRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteTransformer` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteTransformer` | `xAmzTargetDeleteTransformerSchema` | `src/models/xamz-target-delete-transformer.ts` |

### getTransformer

- **Signature**: `getTransformer(request: Transformers.GetTransformerRequestParams, options?: RequestOptions): ApiPromise<undefined, Transformers.GetTransformerError>`
- **Wire**: `POST /#GetTransformer`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonB2BDataInterchangeError` with `kind: "api"`, an instance of `Transformers.GetTransformerError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Transformers.GetTransformerRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetTransformer` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetTransformer` | `xAmzTargetGetTransformerSchema` | `src/models/xamz-target-get-transformer.ts` |

### getTransformerJob

- **Signature**: `getTransformerJob(request: Transformers.GetTransformerJobRequestParams, options?: RequestOptions): ApiPromise<undefined, Transformers.GetTransformerJobError>`
- **Wire**: `POST /#GetTransformerJob`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonB2BDataInterchangeError` with `kind: "api"`, an instance of `Transformers.GetTransformerJobError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Transformers.GetTransformerJobRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetTransformerJob` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetTransformerJob` | `xAmzTargetGetTransformerJobSchema` | `src/models/xamz-target-get-transformer-job.ts` |

### listTransformers

- **Signature**: `listTransformers(request: Transformers.ListTransformersRequestParams, options?: RequestOptions): ApiPromise<undefined, Transformers.ListTransformersError>`
- **Wire**: `POST /#ListTransformers`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonB2BDataInterchangeError` with `kind: "api"`, an instance of `Transformers.ListTransformersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Transformers.ListTransformersRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListTransformers` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListTransformers` | `xAmzTargetListTransformersSchema` | `src/models/xamz-target-list-transformers.ts` |

### startTransformerJob

- **Signature**: `startTransformerJob(request: Transformers.StartTransformerJobRequestParams, options?: RequestOptions): ApiPromise<undefined, Transformers.StartTransformerJobError>`
- **Wire**: `POST /#StartTransformerJob`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonB2BDataInterchangeError` with `kind: "api"`, an instance of `Transformers.StartTransformerJobError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Transformers.StartTransformerJobRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetStartTransformerJob` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetStartTransformerJob` | `xAmzTargetStartTransformerJobSchema` | `src/models/xamz-target-start-transformer-job.ts` |

### updateTransformer

- **Signature**: `updateTransformer(request: Transformers.UpdateTransformerRequestParams, options?: RequestOptions): ApiPromise<undefined, Transformers.UpdateTransformerError>`
- **Wire**: `POST /#UpdateTransformer`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonB2BDataInterchangeError` with `kind: "api"`, an instance of `Transformers.UpdateTransformerError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error402"` [402] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Transformers.UpdateTransformerRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateTransformer` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateTransformer` | `xAmzTargetUpdateTransformerSchema` | `src/models/xamz-target-update-transformer.ts` |

