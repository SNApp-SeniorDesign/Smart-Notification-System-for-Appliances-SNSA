import re

from pydantic import BaseModel, Field, field_validator
from typing import Literal

from app.core.device_auth import normalize_serial
from app.schemas.sound import SoundResponse


DeviceStatus = Literal["offline", "online", "pairing", "waiting"]

MAC_PATTERN = re.compile(r"^(?:[0-9a-f]{2}:){5}[0-9a-f]{2}$")


def validate_mac_address(value: str) -> str:
    normalized = normalize_serial(value.strip()).lower()

    if not MAC_PATTERN.fullmatch(normalized):
        raise ValueError("Serial number must be a valid MAC address")

    return normalized


class DeviceBase(BaseModel):
    device_name: str = Field(min_length=1)


class DeviceCreate(DeviceBase):
    serial_number: str

    @field_validator("serial_number")
    @classmethod
    def validate_serial_number(cls, value: str) -> str:
        return validate_mac_address(value)


class DeviceResponse(DeviceCreate):
    id: int
    user_id: int
    device_status: DeviceStatus
    is_paired: bool

    model_config = {"from_attributes": True}


class DeviceDB(DeviceCreate):
    user_id: int
    is_paired: bool = False
    device_status: DeviceStatus = "offline"


class DeviceUpdate(BaseModel):
    device_name: str | None = None
    device_status: DeviceStatus | None = None
    is_paired: bool | None = None


class DeviceWithSounds(DeviceResponse):
    sounds: list[SoundResponse] = []


class DeviceClaimRequest(BaseModel):
    serial_number: str

    @field_validator("serial_number")
    @classmethod
    def validate_serial_number(cls, value: str) -> str:
        return validate_mac_address(value)


class DeviceClaimResponse(BaseModel):
    device_id: int
    device_key: str
