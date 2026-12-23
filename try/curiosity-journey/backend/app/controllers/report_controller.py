import logging

from fastapi import HTTPException

from app.schemas.report_schema import ReportSchema
from app.services.report_service import ReportService

logger = logging.getLogger(__name__)


class ReportController:

    def __init__(self):
        self.service = ReportService()

    def save_report(self, report: ReportSchema):
        try:
            return self.service.save_report(report)

        except FileNotFoundError as error:
            raise HTTPException(status_code=404,detail=str(error),) from error

        except ValueError as error:
            raise HTTPException(status_code=400,detail=str(error),) from error

        except Exception as error:
            logger.exception("Failed to save curiosity report")
            raise HTTPException(status_code=500,detail="Failed to save report. Check the backend logs.",) from error