<!-- Generated file — do not edit; regenerated with the SDK. -->

# Partnerships — operations

Accessor: `client.partnerships` · Source: `src/resources/partnerships.ts` · 5 operations · Request and error types: namespace `Partnerships`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-b2b-data-interchange`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createPartnership

- **Signature**: `createPartnership(request: Partnerships.CreatePartnershipRequestParams, options?: RequestOptions): ApiPromise<undefined, Partnerships.CreatePartnershipError>`
- **Wire**: `POST /#CreatePartnership`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonB2BDataInterchangeError` with `kind: "api"`, an instance of `Partnerships.CreatePartnershipError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error402"` [402] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Partnerships.CreatePartnershipRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAwsB2BDataInterchangePartnershipsApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAwsB2BDataInterchangePartnershipsApi` | `xAmzTargetAwsB2BDataInterchangePartnershipsApiSchema` | `src/models/xamz-target-aws-b2-bdata-interchange-partnerships-api.ts` |

### deletePartnership

- **Signature**: `deletePartnership(request: Partnerships.DeletePartnershipRequestParams, options?: RequestOptions): ApiPromise<undefined, Partnerships.DeletePartnershipError>`
- **Wire**: `POST /#DeletePartnership`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonB2BDataInterchangeError` with `kind: "api"`, an instance of `Partnerships.DeletePartnershipError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Partnerships.DeletePartnershipRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeletePartnership` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeletePartnership` | `xAmzTargetDeletePartnershipSchema` | `src/models/xamz-target-delete-partnership.ts` |

### getPartnership

- **Signature**: `getPartnership(request: Partnerships.GetPartnershipRequestParams, options?: RequestOptions): ApiPromise<undefined, Partnerships.GetPartnershipError>`
- **Wire**: `POST /#GetPartnership`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonB2BDataInterchangeError` with `kind: "api"`, an instance of `Partnerships.GetPartnershipError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Partnerships.GetPartnershipRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetPartnership` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetPartnership` | `xAmzTargetGetPartnershipSchema` | `src/models/xamz-target-get-partnership.ts` |

### listPartnerships

- **Signature**: `listPartnerships(request: Partnerships.ListPartnershipsRequestParams, options?: RequestOptions): ApiPromise<undefined, Partnerships.ListPartnershipsError>`
- **Wire**: `POST /#ListPartnerships`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonB2BDataInterchangeError` with `kind: "api"`, an instance of `Partnerships.ListPartnershipsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Partnerships.ListPartnershipsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListPartnerships` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListPartnerships` | `xAmzTargetListPartnershipsSchema` | `src/models/xamz-target-list-partnerships.ts` |

### updatePartnership

- **Signature**: `updatePartnership(request: Partnerships.UpdatePartnershipRequestParams, options?: RequestOptions): ApiPromise<undefined, Partnerships.UpdatePartnershipError>`
- **Wire**: `POST /#UpdatePartnership`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonB2BDataInterchangeError` with `kind: "api"`, an instance of `Partnerships.UpdatePartnershipError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error402"` [402] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Partnerships.UpdatePartnershipRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdatePartnership` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdatePartnership` | `xAmzTargetUpdatePartnershipSchema` | `src/models/xamz-target-update-partnership.ts` |

