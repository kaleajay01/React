from datetime import datetime, timezone
from typing import Any


def create_report(data: dict[str, Any]) -> dict[str, Any]:
    report = dict(data)

    # Generate a fresh timestamp for this save.
    report["lastSaved"] = datetime.now(timezone.utc).astimezone().isoformat()

    return report