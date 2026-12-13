# Provider metadata and adapter registry. Secret material is never stored here.
from dataclasses import dataclass
from enum import Enum
from typing import Dict, Protocol, runtime_checkable


class ProviderStatus(str, Enum):
    UNKNOWN = "unknown"
    CONNECTED = "connected"
    DEGRADED = "degraded"
    DISCONNECTED = "disconnected"
    ERROR = "error"


@dataclass(frozen=True)
class ModelDescriptor:
    provider_id: str
    model_id: str
    display_name: str
    status: ProviderStatus = ProviderStatus.UNKNOWN


@runtime_checkable
class ProviderAdapter(Protocol):
    provider_id: str

    def list_models(self):
        ...

    def health_check(self):
        ...


class ProviderRegistry:
    def __init__(self):
        self._adapters: Dict[str, ProviderAdapter] = {}

    def register(self, adapter):
        provider_id = getattr(adapter, "provider_id", None)
        if not provider_id:
            raise ValueError("adapter must declare a non-empty provider_id")
        if provider_id in self._adapters:
            raise ValueError("provider already registered: {}".format(provider_id))
        self._adapters[provider_id] = adapter

    def get(self, provider_id):
        return self._adapters[provider_id]

    def provider_ids(self):
        return tuple(sorted(self._adapters))
