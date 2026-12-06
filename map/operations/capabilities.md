<!-- Generated file — do not edit; regenerated with the SDK. -->

# Capabilities — operations

Accessor: `client.capabilities` · Source: `src/resources/capabilities.ts` · 5 operations · Request and error types: namespace `Capabilities`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-b2b-data-interchange`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createCapability

- **Signature**: `createCapability(request: Capabilities.CreateCapabilityRequestParams, options?: RequestOptions): ApiPromise<undefined, Capabilities.CreateCapabilityError>`
- **Wire**: `POST /#CreateCapability`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonB2BDataInterchangeError` with `kind: "api"`, an instance of `Capabilities.CreateCapabilityError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error402"` [402] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Capabilities.CreateCapabilityRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTarget` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTarget` | `xAmzTargetSchema` | `src/models/xamz-target.ts` |

### deleteCapability

- **Signature**: `deleteCapability(request: Capabilities.DeleteCapabilityRequestParams, options?: RequestOptions): ApiPromise<undefined, Capabilities.DeleteCapabilityError>`
- **Wire**: `POST /#DeleteCapability`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonB2BDataInterchangeError` with `kind: "api"`, an instance of `Capabilities.DeleteCapabilityError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Capabilities.DeleteCapabilityRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteCapability` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteCapability` | `xAmzTargetDeleteCapabilitySchema` | `src/models/xamz-target-delete-capability.ts` |

### getCapability

- **Signature**: `getCapability(request: Capabilities.GetCapabilityRequestParams, options?: RequestOptions): ApiPromise<undefined, Capabilities.GetCapabilityError>`
- **Wire**: `POST /#GetCapability`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonB2BDataInterchangeError` with `kind: "api"`, an instance of `Capabilities.GetCapabilityError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Capabilities.GetCapabilityRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetCapability` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetCapability` | `xAmzTargetGetCapabilitySchema` | `src/models/xamz-target-get-capability.ts` |

### listCapabilities

- **Signature**: `listCapabilities(request: Capabilities.ListCapabilitiesRequestParams, options?: RequestOptions): ApiPromise<undefined, Capabilities.ListCapabilitiesError>`
- **Wire**: `POST /#ListCapabilities`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonB2BDataInterchangeError` with `kind: "api"`, an instance of `Capabilities.ListCapabilitiesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Capabilities.ListCapabilitiesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListCapabilities` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListCapabilities` | `xAmzTargetListCapabilitiesSchema` | `src/models/xamz-target-list-capabilities.ts` |

### updateCapability

- **Signature**: `updateCapability(request: Capabilities.UpdateCapabilityRequestParams, options?: RequestOptions): ApiPromise<undefined, Capabilities.UpdateCapabilityError>`
- **Wire**: `POST /#UpdateCapability`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonB2BDataInterchangeError` with `kind: "api"`, an instance of `Capabilities.UpdateCapabilityError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error402"` [402] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Capabilities.UpdateCapabilityRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateCapability` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateCapability` | `xAmzTargetUpdateCapabilitySchema` | `src/models/xamz-target-update-capability.ts` |

