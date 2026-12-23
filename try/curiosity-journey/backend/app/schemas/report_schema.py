from typing import Any

from pydantic import BaseModel, ConfigDict, Field


class ReportSchema(BaseModel):
    model_config = ConfigDict(extra="allow")

    student: dict[str, Any]
    curiosityIndex: float
    dimensions: list[dict[str, Any]]
    statistics: Any
    mentorFeedback: str

    # Optional fields
    lastSaved: str | None = None


class SaveReportResponse(BaseModel):
    message: str
    file: str
    reportCount: int
    lastSaved: str