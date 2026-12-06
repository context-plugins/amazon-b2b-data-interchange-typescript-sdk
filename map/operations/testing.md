<!-- Generated file — do not edit; regenerated with the SDK. -->

# Testing — operations

Accessor: `client.testing` · Source: `src/resources/testing.ts` · 5 operations · Request and error types: namespace `Testing`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-b2b-data-interchange`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createStarterMappingTemplate

- **Signature**: `createStarterMappingTemplate(request: Testing.CreateStarterMappingTemplateRequestParams, options?: RequestOptions): ApiPromise<undefined, Testing.CreateStarterMappingTemplateError>`
- **Wire**: `POST /#CreateStarterMappingTemplate`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonB2BDataInterchangeError` with `kind: "api"`, an instance of `Testing.CreateStarterMappingTemplateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Testing.CreateStarterMappingTemplateRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAwsB2BDataInterchangeTestingApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAwsB2BDataInterchangeTestingApi` | `xAmzTargetAwsB2BDataInterchangeTestingApiSchema` | `src/models/xamz-target-aws-b2-bdata-interchange-testing-api.ts` |

### generateMapping

- **Signature**: `generateMapping(request: Testing.GenerateMappingRequestParams, options?: RequestOptions): ApiPromise<undefined, Testing.GenerateMappingError>`
- **Wire**: `POST /#GenerateMapping`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonB2BDataInterchangeError` with `kind: "api"`, an instance of `Testing.GenerateMappingError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Testing.GenerateMappingRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGenerateMapping` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGenerateMapping` | `xAmzTargetGenerateMappingSchema` | `src/models/xamz-target-generate-mapping.ts` |

### testConversion

- **Signature**: `testConversion(request: Testing.TestConversionRequestParams, options?: RequestOptions): ApiPromise<undefined, Testing.TestConversionError>`
- **Wire**: `POST /#TestConversion`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonB2BDataInterchangeError` with `kind: "api"`, an instance of `Testing.TestConversionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Testing.TestConversionRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetTestConversion` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetTestConversion` | `xAmzTargetTestConversionSchema` | `src/models/xamz-target-test-conversion.ts` |

### testMapping

- **Signature**: `testMapping(request: Testing.TestMappingRequestParams, options?: RequestOptions): ApiPromise<undefined, Testing.TestMappingError>`
- **Wire**: `POST /#TestMapping`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonB2BDataInterchangeError` with `kind: "api"`, an instance of `Testing.TestMappingError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Testing.TestMappingRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetTestMapping` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetTestMapping` | `xAmzTargetTestMappingSchema` | `src/models/xamz-target-test-mapping.ts` |

### testParsing

- **Signature**: `testParsing(request: Testing.TestParsingRequestParams, options?: RequestOptions): ApiPromise<undefined, Testing.TestParsingError>`
- **Wire**: `POST /#TestParsing`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonB2BDataInterchangeError` with `kind: "api"`, an instance of `Testing.TestParsingError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Testing.TestParsingRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetTestParsing` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetTestParsing` | `xAmzTargetTestParsingSchema` | `src/models/xamz-target-test-parsing.ts` |

