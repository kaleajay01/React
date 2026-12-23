from fastapi import APIRouter

from app.controllers.report_controller import ReportController
from app.schemas.report_schema import (ReportSchema,SaveReportResponse,)

router = APIRouter(prefix="/api",tags=["Reports"],)

controller = ReportController()

@router.post("/save-report",response_model=SaveReportResponse,)
def save_report(report: ReportSchema):
    return controller.save_report(report)


