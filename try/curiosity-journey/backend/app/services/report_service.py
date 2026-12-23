from typing import Any

from app.models.report import create_report
from app.repositories.report_repository import ReportRepository
from app.schemas.report_schema import ReportSchema

class ReportService:

    def __init__(self):
        self.repository = ReportRepository()

    def save_report( self, incoming_data: ReportSchema,) -> dict[str, Any]:

        report = create_report(incoming_data.model_dump(exclude_none=True))
        existing_data = self.repository.read()
        reports = existing_data.get("reports", [])

        if not isinstance(reports, list):
            reports = [reports]
        reports.append(report)
        existing_data["reports"] = reports
        file_path = self.repository.save(existing_data)

        return {
            "message": "Report saved successfully.",
            "file": file_path,
            "reportCount": len(reports),
            "lastSaved": report["lastSaved"],
        }