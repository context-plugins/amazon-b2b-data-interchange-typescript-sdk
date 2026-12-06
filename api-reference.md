# Reference

> Source: [AmazonB2BDataInterchangeClient](src/client.ts)

## Capabilities

> Source: [Capabilities](src/resources/capabilities.ts)

<details>
<summary><code>createCapability(request: Capabilities.CreateCapabilityRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Capabilities.CreateCapabilityError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Instantiates a capability based on the specified parameters. A trading capability contains the information required to transform incoming EDI documents into JSON or XML outputs.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.capabilities.createCapability({ xAmzTarget: XAmzTarget.B2BiCreateCapability });
} catch (err) {
  // TODO: Handle 'err' of type Capabilities.CreateCapabilityError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.capabilities
  .createCapability({ xAmzTarget: XAmzTarget.B2BiCreateCapability })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTarget](src/models/xamz-target.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.capabilities.createCapability(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Capabilities.CreateCapabilityError](src/resources/capabilities.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.capabilities.createCapability(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Capabilities.CreateCapabilityError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonB2BDataInterchangeError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteCapability(request: Capabilities.DeleteCapabilityRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Capabilities.DeleteCapabilityError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specified capability. A trading capability contains the information required to transform incoming EDI documents into JSON or XML outputs.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.capabilities.deleteCapability({ xAmzTarget: XAmzTargetDeleteCapability.B2BiDeleteCapability });
} catch (err) {
  // TODO: Handle 'err' of type Capabilities.DeleteCapabilityError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.capabilities
  .deleteCapability({ xAmzTarget: XAmzTargetDeleteCapability.B2BiDeleteCapability })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteCapability](src/models/xamz-target-delete-capability.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.capabilities.deleteCapability(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Capabilities.DeleteCapabilityError](src/resources/capabilities.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.capabilities.deleteCapability(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Capabilities.DeleteCapabilityError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonB2BDataInterchangeError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getCapability(request: Capabilities.GetCapabilityRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Capabilities.GetCapabilityError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the details for the specified capability. A trading capability contains the information required to transform incoming EDI documents into JSON or XML outputs.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.capabilities.getCapability({ xAmzTarget: XAmzTargetGetCapability.B2BiGetCapability });
} catch (err) {
  // TODO: Handle 'err' of type Capabilities.GetCapabilityError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.capabilities
  .getCapability({ xAmzTarget: XAmzTargetGetCapability.B2BiGetCapability })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetCapability](src/models/xamz-target-get-capability.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.capabilities.getCapability(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Capabilities.GetCapabilityError](src/resources/capabilities.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.capabilities.getCapability(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Capabilities.GetCapabilityError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonB2BDataInterchangeError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listCapabilities(request: Capabilities.ListCapabilitiesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Capabilities.ListCapabilitiesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the capabilities associated with your Amazon Web Services account for your current or specified region. A trading capability contains the information required to transform incoming EDI documents into JSON or XML outputs.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.capabilities.listCapabilities({ xAmzTarget: XAmzTargetListCapabilities.B2BiListCapabilities });
} catch (err) {
  // TODO: Handle 'err' of type Capabilities.ListCapabilitiesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.capabilities
  .listCapabilities({ xAmzTarget: XAmzTargetListCapabilities.B2BiListCapabilities })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListCapabilities](src/models/xamz-target-list-capabilities.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.capabilities.listCapabilities(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Capabilities.ListCapabilitiesError](src/resources/capabilities.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.capabilities.listCapabilities(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Capabilities.ListCapabilitiesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonB2BDataInterchangeError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateCapability(request: Capabilities.UpdateCapabilityRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Capabilities.UpdateCapabilityError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates some of the parameters for a capability, based on the specified parameters. A trading capability contains the information required to transform incoming EDI documents into JSON or XML outputs.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.capabilities.updateCapability({ xAmzTarget: XAmzTargetUpdateCapability.B2BiUpdateCapability });
} catch (err) {
  // TODO: Handle 'err' of type Capabilities.UpdateCapabilityError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.capabilities
  .updateCapability({ xAmzTarget: XAmzTargetUpdateCapability.B2BiUpdateCapability })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateCapability](src/models/xamz-target-update-capability.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.capabilities.updateCapability(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Capabilities.UpdateCapabilityError](src/resources/capabilities.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.capabilities.updateCapability(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Capabilities.UpdateCapabilityError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonB2BDataInterchangeError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Partnerships

> Source: [Partnerships](src/resources/partnerships.ts)

<details>
<summary><code>createPartnership(request: Partnerships.CreatePartnershipRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Partnerships.CreatePartnershipError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a partnership between a customer and a trading partner, based on the supplied parameters. A partnership represents the connection between you and your trading partner. It ties together a profile and one or more trading capabilities.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.partnerships.createPartnership({
    xAmzTarget: XAmzTargetAwsB2BDataInterchangePartnershipsApi.B2BiCreatePartnership,
  });
} catch (err) {
  // TODO: Handle 'err' of type Partnerships.CreatePartnershipError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.partnerships
  .createPartnership({ xAmzTarget: XAmzTargetAwsB2BDataInterchangePartnershipsApi.B2BiCreatePartnership })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAwsB2BDataInterchangePartnershipsApi](src/models/xamz-target-aws-b2-bdata-interchange-partnerships-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.partnerships.createPartnership(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Partnerships.CreatePartnershipError](src/resources/partnerships.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.partnerships.createPartnership(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Partnerships.CreatePartnershipError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonB2BDataInterchangeError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deletePartnership(request: Partnerships.DeletePartnershipRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Partnerships.DeletePartnershipError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specified partnership. A partnership represents the connection between you and your trading partner. It ties together a profile and one or more trading capabilities.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.partnerships.deletePartnership({
    xAmzTarget: XAmzTargetDeletePartnership.B2BiDeletePartnership,
  });
} catch (err) {
  // TODO: Handle 'err' of type Partnerships.DeletePartnershipError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.partnerships
  .deletePartnership({ xAmzTarget: XAmzTargetDeletePartnership.B2BiDeletePartnership })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeletePartnership](src/models/xamz-target-delete-partnership.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.partnerships.deletePartnership(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Partnerships.DeletePartnershipError](src/resources/partnerships.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.partnerships.deletePartnership(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Partnerships.DeletePartnershipError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonB2BDataInterchangeError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getPartnership(request: Partnerships.GetPartnershipRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Partnerships.GetPartnershipError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the details for a partnership, based on the partner and profile IDs specified. A partnership represents the connection between you and your trading partner. It ties together a profile and one or more trading capabilities.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.partnerships.getPartnership({ xAmzTarget: XAmzTargetGetPartnership.B2BiGetPartnership });
} catch (err) {
  // TODO: Handle 'err' of type Partnerships.GetPartnershipError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.partnerships
  .getPartnership({ xAmzTarget: XAmzTargetGetPartnership.B2BiGetPartnership })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetPartnership](src/models/xamz-target-get-partnership.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.partnerships.getPartnership(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Partnerships.GetPartnershipError](src/resources/partnerships.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.partnerships.getPartnership(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Partnerships.GetPartnershipError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonB2BDataInterchangeError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listPartnerships(request: Partnerships.ListPartnershipsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Partnerships.ListPartnershipsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the partnerships associated with your Amazon Web Services account for your current or specified region. A partnership represents the connection between you and your trading partner. It ties together a profile and one or more trading capabilities.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.partnerships.listPartnerships({ xAmzTarget: XAmzTargetListPartnerships.B2BiListPartnerships });
} catch (err) {
  // TODO: Handle 'err' of type Partnerships.ListPartnershipsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.partnerships
  .listPartnerships({ xAmzTarget: XAmzTargetListPartnerships.B2BiListPartnerships })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListPartnerships](src/models/xamz-target-list-partnerships.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.partnerships.listPartnerships(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Partnerships.ListPartnershipsError](src/resources/partnerships.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.partnerships.listPartnerships(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Partnerships.ListPartnershipsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonB2BDataInterchangeError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updatePartnership(request: Partnerships.UpdatePartnershipRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Partnerships.UpdatePartnershipError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates some of the parameters for a partnership between a customer and trading partner. A partnership represents the connection between you and your trading partner. It ties together a profile and one or more trading capabilities.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.partnerships.updatePartnership({
    xAmzTarget: XAmzTargetUpdatePartnership.B2BiUpdatePartnership,
  });
} catch (err) {
  // TODO: Handle 'err' of type Partnerships.UpdatePartnershipError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.partnerships
  .updatePartnership({ xAmzTarget: XAmzTargetUpdatePartnership.B2BiUpdatePartnership })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdatePartnership](src/models/xamz-target-update-partnership.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.partnerships.updatePartnership(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Partnerships.UpdatePartnershipError](src/resources/partnerships.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.partnerships.updatePartnership(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Partnerships.UpdatePartnershipError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonB2BDataInterchangeError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Profiles

> Source: [Profiles](src/resources/profiles.ts)

<details>
<summary><code>createProfile(request: Profiles.CreateProfileRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Profiles.CreateProfileError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a customer profile. You can have up to five customer profiles, each representing a distinct private network. A profile is the mechanism used to create the concept of a private network.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.profiles.createProfile({
    xAmzTarget: XAmzTargetAwsB2BDataInterchangeProfilesApi.B2BiCreateProfile,
  });
} catch (err) {
  // TODO: Handle 'err' of type Profiles.CreateProfileError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.profiles
  .createProfile({ xAmzTarget: XAmzTargetAwsB2BDataInterchangeProfilesApi.B2BiCreateProfile })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAwsB2BDataInterchangeProfilesApi](src/models/xamz-target-aws-b2-bdata-interchange-profiles-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.profiles.createProfile(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Profiles.CreateProfileError](src/resources/profiles.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.profiles.createProfile(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Profiles.CreateProfileError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonB2BDataInterchangeError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteProfile(request: Profiles.DeleteProfileRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Profiles.DeleteProfileError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specified profile. A profile is the mechanism used to create the concept of a private network.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.profiles.deleteProfile({ xAmzTarget: XAmzTargetDeleteProfile.B2BiDeleteProfile });
} catch (err) {
  // TODO: Handle 'err' of type Profiles.DeleteProfileError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.profiles
  .deleteProfile({ xAmzTarget: XAmzTargetDeleteProfile.B2BiDeleteProfile })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteProfile](src/models/xamz-target-delete-profile.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.profiles.deleteProfile(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Profiles.DeleteProfileError](src/resources/profiles.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.profiles.deleteProfile(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Profiles.DeleteProfileError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonB2BDataInterchangeError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getProfile(request: Profiles.GetProfileRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Profiles.GetProfileError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the details for the profile specified by the profile ID. A profile is the mechanism used to create the concept of a private network.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.profiles.getProfile({ xAmzTarget: XAmzTargetGetProfile.B2BiGetProfile });
} catch (err) {
  // TODO: Handle 'err' of type Profiles.GetProfileError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.profiles
  .getProfile({ xAmzTarget: XAmzTargetGetProfile.B2BiGetProfile })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetProfile](src/models/xamz-target-get-profile.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.profiles.getProfile(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Profiles.GetProfileError](src/resources/profiles.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.profiles.getProfile(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Profiles.GetProfileError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonB2BDataInterchangeError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listProfiles(request: Profiles.ListProfilesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Profiles.ListProfilesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the profiles associated with your Amazon Web Services account for your current or specified region. A profile is the mechanism used to create the concept of a private network.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.profiles.listProfiles({ xAmzTarget: XAmzTargetListProfiles.B2BiListProfiles });
} catch (err) {
  // TODO: Handle 'err' of type Profiles.ListProfilesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.profiles
  .listProfiles({ xAmzTarget: XAmzTargetListProfiles.B2BiListProfiles })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListProfiles](src/models/xamz-target-list-profiles.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.profiles.listProfiles(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Profiles.ListProfilesError](src/resources/profiles.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.profiles.listProfiles(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Profiles.ListProfilesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonB2BDataInterchangeError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateProfile(request: Profiles.UpdateProfileRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Profiles.UpdateProfileError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the specified parameters for a profile. A profile is the mechanism used to create the concept of a private network.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.profiles.updateProfile({ xAmzTarget: XAmzTargetUpdateProfile.B2BiUpdateProfile });
} catch (err) {
  // TODO: Handle 'err' of type Profiles.UpdateProfileError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.profiles
  .updateProfile({ xAmzTarget: XAmzTargetUpdateProfile.B2BiUpdateProfile })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateProfile](src/models/xamz-target-update-profile.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.profiles.updateProfile(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Profiles.UpdateProfileError](src/resources/profiles.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.profiles.updateProfile(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Profiles.UpdateProfileError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonB2BDataInterchangeError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Tags

> Source: [Tags](src/resources/tags.ts)

<details>
<summary><code>listTagsForResource(request: Tags.ListTagsForResourceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Tags.ListTagsForResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists all of the tags associated with the Amazon Resource Name (ARN) that you specify. The resource can be a capability, partnership, profile, or transformer.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.tags.listTagsForResource({
    xAmzTarget: XAmzTargetAwsB2BDataInterchangeTagsApi.B2BiListTagsForResource,
  });
} catch (err) {
  // TODO: Handle 'err' of type Tags.ListTagsForResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags
  .listTagsForResource({ xAmzTarget: XAmzTargetAwsB2BDataInterchangeTagsApi.B2BiListTagsForResource })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAwsB2BDataInterchangeTagsApi](src/models/xamz-target-aws-b2-bdata-interchange-tags-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.listTagsForResource(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Tags.ListTagsForResourceError](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.listTagsForResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Tags.ListTagsForResourceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonB2BDataInterchangeError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>tagResource(request: Tags.TagResourceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Tags.TagResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Attaches a key-value pair to a resource, as identified by its Amazon Resource Name (ARN). Resources are capability, partnership, profile, transformers and other entities. There is no response returned from this call.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.tags.tagResource({ xAmzTarget: XAmzTargetTagResource.B2BiTagResource });
} catch (err) {
  // TODO: Handle 'err' of type Tags.TagResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags
  .tagResource({ xAmzTarget: XAmzTargetTagResource.B2BiTagResource })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetTagResource](src/models/xamz-target-tag-resource.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.tagResource(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Tags.TagResourceError](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.tagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Tags.TagResourceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonB2BDataInterchangeError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>untagResource(request: Tags.UntagResourceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Tags.UntagResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Detaches a key-value pair from the specified resource, as identified by its Amazon Resource Name (ARN). Resources are capability, partnership, profile, transformers and other entities.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.tags.untagResource({ xAmzTarget: XAmzTargetUntagResource.B2BiUntagResource });
} catch (err) {
  // TODO: Handle 'err' of type Tags.UntagResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags
  .untagResource({ xAmzTarget: XAmzTargetUntagResource.B2BiUntagResource })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUntagResource](src/models/xamz-target-untag-resource.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.untagResource(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Tags.UntagResourceError](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.untagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Tags.UntagResourceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonB2BDataInterchangeError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Testing

> Source: [Testing](src/resources/testing.ts)

<details>
<summary><code>createStarterMappingTemplate(request: Testing.CreateStarterMappingTemplateRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Testing.CreateStarterMappingTemplateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Amazon Web Services B2B Data Interchange uses a mapping template in JSONata or XSLT format to transform a customer input file into a JSON or XML file that can be converted to EDI. If you provide a sample EDI file with the same structure as the EDI files that you wish to generate, then the service can generate a mapping template. The starter template contains placeholder values which you can replace with JSONata or XSLT expressions to take data from your input file and insert it into the JSON or XML file that is used to generate the EDI. If you do not provide a sample EDI file, then the service can generate a mapping template based on the EDI settings in the templateDetails parameter. Currently, we only support generating a template that can generate the input to produce an Outbound X12 EDI file.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.testing.createStarterMappingTemplate({
    xAmzTarget: XAmzTargetAwsB2BDataInterchangeTestingApi.B2BiCreateStarterMappingTemplate,
  });
} catch (err) {
  // TODO: Handle 'err' of type Testing.CreateStarterMappingTemplateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.testing
  .createStarterMappingTemplate({
    xAmzTarget: XAmzTargetAwsB2BDataInterchangeTestingApi.B2BiCreateStarterMappingTemplate,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAwsB2BDataInterchangeTestingApi](src/models/xamz-target-aws-b2-bdata-interchange-testing-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.testing.createStarterMappingTemplate(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Testing.CreateStarterMappingTemplateError](src/resources/testing.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.testing.createStarterMappingTemplate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Testing.CreateStarterMappingTemplateError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonB2BDataInterchangeError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>generateMapping(request: Testing.GenerateMappingRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Testing.GenerateMappingError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Takes sample input and output documents and uses Amazon Bedrock to generate a mapping automatically. Depending on the accuracy and other factors, you can then edit the mapping for your needs. Before you can use the AI-assisted feature for Amazon Web Services B2B Data Interchange you must enable models in Amazon Bedrock. For details, see AI-assisted template mapping prerequisites in the Amazon Web Services B2B Data Interchange User guide. To generate a mapping, perform the following steps: Start with an X12 EDI document to use as the input. Call TestMapping using your EDI document. Use the output from the TestMapping operation as either input or output for your GenerateMapping call, along with your sample file.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.testing.generateMapping({ xAmzTarget: XAmzTargetGenerateMapping.B2BiGenerateMapping });
} catch (err) {
  // TODO: Handle 'err' of type Testing.GenerateMappingError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.testing
  .generateMapping({ xAmzTarget: XAmzTargetGenerateMapping.B2BiGenerateMapping })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGenerateMapping](src/models/xamz-target-generate-mapping.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.testing.generateMapping(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Testing.GenerateMappingError](src/resources/testing.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.testing.generateMapping(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Testing.GenerateMappingError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonB2BDataInterchangeError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>testConversion(request: Testing.TestConversionRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Testing.TestConversionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This operation mimics the latter half of a typical Outbound EDI request. It takes an input JSON/XML in the B2Bi shape as input, converts it to an X12 EDI string, and return that string.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.testing.testConversion({ xAmzTarget: XAmzTargetTestConversion.B2BiTestConversion });
} catch (err) {
  // TODO: Handle 'err' of type Testing.TestConversionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.testing
  .testConversion({ xAmzTarget: XAmzTargetTestConversion.B2BiTestConversion })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetTestConversion](src/models/xamz-target-test-conversion.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.testing.testConversion(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Testing.TestConversionError](src/resources/testing.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.testing.testConversion(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Testing.TestConversionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonB2BDataInterchangeError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>testMapping(request: Testing.TestMappingRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Testing.TestMappingError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Maps the input file according to the provided template file. The API call downloads the file contents from the Amazon S3 location, and passes the contents in as a string, to the inputFileContent parameter.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.testing.testMapping({ xAmzTarget: XAmzTargetTestMapping.B2BiTestMapping });
} catch (err) {
  // TODO: Handle 'err' of type Testing.TestMappingError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.testing
  .testMapping({ xAmzTarget: XAmzTargetTestMapping.B2BiTestMapping })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetTestMapping](src/models/xamz-target-test-mapping.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.testing.testMapping(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Testing.TestMappingError](src/resources/testing.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.testing.testMapping(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Testing.TestMappingError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonB2BDataInterchangeError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>testParsing(request: Testing.TestParsingRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Testing.TestParsingError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Parses the input EDI (electronic data interchange) file. The input file has a file size limit of 250 KB.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.testing.testParsing({ xAmzTarget: XAmzTargetTestParsing.B2BiTestParsing });
} catch (err) {
  // TODO: Handle 'err' of type Testing.TestParsingError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.testing
  .testParsing({ xAmzTarget: XAmzTargetTestParsing.B2BiTestParsing })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetTestParsing](src/models/xamz-target-test-parsing.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.testing.testParsing(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Testing.TestParsingError](src/resources/testing.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.testing.testParsing(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Testing.TestParsingError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonB2BDataInterchangeError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Transformers

> Source: [Transformers](src/resources/transformers.ts)

<details>
<summary><code>createTransformer(request: Transformers.CreateTransformerRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Transformers.CreateTransformerError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a transformer. Amazon Web Services B2B Data Interchange currently supports two scenarios: Inbound EDI: the Amazon Web Services customer receives an EDI file from their trading partner. Amazon Web Services B2B Data Interchange converts this EDI file into a JSON or XML file with a service-defined structure. A mapping template provided by the customer, in JSONata or XSLT format, is optionally applied to this file to produce a JSON or XML file with the structure the customer requires. Outbound EDI: the Amazon Web Services customer has a JSON or XML file containing data that they wish to use in an EDI file. A mapping template, provided by the customer (in either JSONata or XSLT format) is applied to this file to generate a JSON or XML file in the service-defined structure. This file is then converted to an EDI file. The following fields are provided for backwards compatibility only: fileFormat, mappingTemplate, ediType, and sampleDocument. Use the mapping data type in place of mappingTemplate and fileFormat Use the sampleDocuments data type in place of sampleDocument Use either the inputConversion or outputConversion in place of ediType

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.transformers.createTransformer({
    xAmzTarget: XAmzTargetAwsB2BDataInterchangeTransformersApi.B2BiCreateTransformer,
  });
} catch (err) {
  // TODO: Handle 'err' of type Transformers.CreateTransformerError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.transformers
  .createTransformer({ xAmzTarget: XAmzTargetAwsB2BDataInterchangeTransformersApi.B2BiCreateTransformer })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAwsB2BDataInterchangeTransformersApi](src/models/xamz-target-aws-b2-bdata-interchange-transformers-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.transformers.createTransformer(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Transformers.CreateTransformerError](src/resources/transformers.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.transformers.createTransformer(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Transformers.CreateTransformerError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonB2BDataInterchangeError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteTransformer(request: Transformers.DeleteTransformerRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Transformers.DeleteTransformerError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specified transformer. A transformer can take an EDI file as input and transform it into a JSON-or XML-formatted document. Alternatively, a transformer can take a JSON-or XML-formatted document as input and transform it into an EDI file.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.transformers.deleteTransformer({
    xAmzTarget: XAmzTargetDeleteTransformer.B2BiDeleteTransformer,
  });
} catch (err) {
  // TODO: Handle 'err' of type Transformers.DeleteTransformerError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.transformers
  .deleteTransformer({ xAmzTarget: XAmzTargetDeleteTransformer.B2BiDeleteTransformer })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteTransformer](src/models/xamz-target-delete-transformer.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.transformers.deleteTransformer(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Transformers.DeleteTransformerError](src/resources/transformers.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.transformers.deleteTransformer(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Transformers.DeleteTransformerError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonB2BDataInterchangeError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getTransformer(request: Transformers.GetTransformerRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Transformers.GetTransformerError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the details for the transformer specified by the transformer ID. A transformer can take an EDI file as input and transform it into a JSON-or XML-formatted document. Alternatively, a transformer can take a JSON-or XML-formatted document as input and transform it into an EDI file.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.transformers.getTransformer({ xAmzTarget: XAmzTargetGetTransformer.B2BiGetTransformer });
} catch (err) {
  // TODO: Handle 'err' of type Transformers.GetTransformerError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.transformers
  .getTransformer({ xAmzTarget: XAmzTargetGetTransformer.B2BiGetTransformer })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetTransformer](src/models/xamz-target-get-transformer.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.transformers.getTransformer(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Transformers.GetTransformerError](src/resources/transformers.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.transformers.getTransformer(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Transformers.GetTransformerError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonB2BDataInterchangeError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getTransformerJob(request: Transformers.GetTransformerJobRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Transformers.GetTransformerJobError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the details of the transformer run, based on the Transformer job ID. If 30 days have elapsed since your transformer job was started, the system deletes it. So, if you run GetTransformerJob and supply a transformerId and transformerJobId for a job that was started more than 30 days previously, you receive a 404 response.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.transformers.getTransformerJob({
    xAmzTarget: XAmzTargetGetTransformerJob.B2BiGetTransformerJob,
  });
} catch (err) {
  // TODO: Handle 'err' of type Transformers.GetTransformerJobError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.transformers
  .getTransformerJob({ xAmzTarget: XAmzTargetGetTransformerJob.B2BiGetTransformerJob })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetTransformerJob](src/models/xamz-target-get-transformer-job.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.transformers.getTransformerJob(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Transformers.GetTransformerJobError](src/resources/transformers.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.transformers.getTransformerJob(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Transformers.GetTransformerJobError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonB2BDataInterchangeError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listTransformers(request: Transformers.ListTransformersRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Transformers.ListTransformersError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the available transformers. A transformer can take an EDI file as input and transform it into a JSON-or XML-formatted document. Alternatively, a transformer can take a JSON-or XML-formatted document as input and transform it into an EDI file.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.transformers.listTransformers({ xAmzTarget: XAmzTargetListTransformers.B2BiListTransformers });
} catch (err) {
  // TODO: Handle 'err' of type Transformers.ListTransformersError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.transformers
  .listTransformers({ xAmzTarget: XAmzTargetListTransformers.B2BiListTransformers })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListTransformers](src/models/xamz-target-list-transformers.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.transformers.listTransformers(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Transformers.ListTransformersError](src/resources/transformers.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.transformers.listTransformers(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Transformers.ListTransformersError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonB2BDataInterchangeError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startTransformerJob(request: Transformers.StartTransformerJobRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Transformers.StartTransformerJobError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Runs a job, using a transformer, to parse input EDI (electronic data interchange) file into the output structures used by Amazon Web Services B2B Data Interchange. If you only want to transform EDI (electronic data interchange) documents, you don't need to create profiles, partnerships or capabilities. Just create and configure a transformer, and then run the StartTransformerJob API to process your files. The system stores transformer jobs for 30 days. During that period, you can run GetTransformerJob and supply its transformerId and transformerJobId to return details of the job.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.transformers.startTransformerJob({
    xAmzTarget: XAmzTargetStartTransformerJob.B2BiStartTransformerJob,
  });
} catch (err) {
  // TODO: Handle 'err' of type Transformers.StartTransformerJobError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.transformers
  .startTransformerJob({ xAmzTarget: XAmzTargetStartTransformerJob.B2BiStartTransformerJob })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetStartTransformerJob](src/models/xamz-target-start-transformer-job.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.transformers.startTransformerJob(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Transformers.StartTransformerJobError](src/resources/transformers.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.transformers.startTransformerJob(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Transformers.StartTransformerJobError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonB2BDataInterchangeError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateTransformer(request: Transformers.UpdateTransformerRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Transformers.UpdateTransformerError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the specified parameters for a transformer. A transformer can take an EDI file as input and transform it into a JSON-or XML-formatted document. Alternatively, a transformer can take a JSON-or XML-formatted document as input and transform it into an EDI file.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.transformers.updateTransformer({
    xAmzTarget: XAmzTargetUpdateTransformer.B2BiUpdateTransformer,
  });
} catch (err) {
  // TODO: Handle 'err' of type Transformers.UpdateTransformerError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.transformers
  .updateTransformer({ xAmzTarget: XAmzTargetUpdateTransformer.B2BiUpdateTransformer })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateTransformer](src/models/xamz-target-update-transformer.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.transformers.updateTransformer(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Transformers.UpdateTransformerError](src/resources/transformers.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.transformers.updateTransformer(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Transformers.UpdateTransformerError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonB2BDataInterchangeError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

