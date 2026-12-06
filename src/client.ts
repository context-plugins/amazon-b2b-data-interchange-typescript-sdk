import { buildAuthSchemes, type AuthSchemes } from "./auth-schemes.js";
import type { ClientOptions } from "./client-options.js";
import { buildCoreClientOptions } from "./core/client-options.js";
import { RawClient } from "./core/raw-client.js";
import * as host from "./core/runtime-environment.js";
import * as s from "./core/validation/index.js";
import { Capabilities } from "./resources/capabilities.js";
import { Partnerships } from "./resources/partnerships.js";
import { Profiles } from "./resources/profiles.js";
import { Tags } from "./resources/tags.js";
import { Testing } from "./resources/testing.js";
import { Transformers } from "./resources/transformers.js";
import { buildServers, type Servers } from "./servers.js";

/**
 * Generated from AWS's published Smithy model for AWS B2B Data Interchange. 5 operation(s).
 */
export class AmazonB2BDataInterchangeClient {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;
  #capabilities?: Capabilities;
  #partnerships?: Partnerships;
  #profiles?: Profiles;
  #tags?: Tags;
  #testing?: Testing;
  #transformers?: Transformers;

  constructor(options: ClientOptions = {}) {
    this.#rawClient = new RawClient({
      ...buildCoreClientOptions(options, "AMAZON_B2_BDATA_INTERCHANGE_LOG"),
      defaultHeaders: [
        { name: "User-Agent", value: "AmazonB2BDataInterchangeClient/0.1.0 TypeScript", schema: s.string() },
        { name: "X-APIMatic-Lang", value: "TypeScript", schema: s.string() },
        { name: "X-APIMatic-Package-Version", value: "0.1.0", schema: s.string() },
        { name: "X-APIMatic-Gen-Version", value: "4.0.0", schema: s.string() },
        { name: "X-APIMatic-OS", value: host.operatingSystem(), schema: s.optional(s.string()) },
        { name: "X-APIMatic-Runtime", value: host.runtimeDescription(), schema: s.optional(s.string()) },
      ],
      defaultQuery: [],
      defaultPathParams: [],
    });

    this.#servers = buildServers(options);

    this.#auth = buildAuthSchemes(options);
  }

  get capabilities(): Capabilities {
    return (this.#capabilities ??= new Capabilities(this.#rawClient, this.#servers, this.#auth));
  }

  get partnerships(): Partnerships {
    return (this.#partnerships ??= new Partnerships(this.#rawClient, this.#servers, this.#auth));
  }

  get profiles(): Profiles {
    return (this.#profiles ??= new Profiles(this.#rawClient, this.#servers, this.#auth));
  }

  get tags(): Tags {
    return (this.#tags ??= new Tags(this.#rawClient, this.#servers, this.#auth));
  }

  get testing(): Testing {
    return (this.#testing ??= new Testing(this.#rawClient, this.#servers, this.#auth));
  }

  get transformers(): Transformers {
    return (this.#transformers ??= new Transformers(this.#rawClient, this.#servers, this.#auth));
  }
}
