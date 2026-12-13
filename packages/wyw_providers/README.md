# wyw-providers

Provider-neutral contracts for applications that integrate multiple model services. The core package contains metadata and an adapter registry, not provider SDKs or credentials.

## API

- `ProviderStatus`: connection/health state labels.
- `ModelDescriptor`: provider ID, model ID, display name, and status.
- `ProviderAdapter`: runtime-checkable protocol for provider adapters.
- `ProviderRegistry`: duplicate-safe registration and lookup by provider ID.

Provider adapters implement `list_models()` and `health_check()`. Keep tokens, API keys, and other secret material in a separate secret-management layer; never put them in model descriptors.

Python 3.9+, standard library only.
