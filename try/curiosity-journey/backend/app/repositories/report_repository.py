import json
from typing import Any
from pathlib import Path

DATA_FILE = Path("backend/src/data/curiosityReport.json")

class ReportRepository:

    def read(self) -> dict[str, Any]:
        if not DATA_FILE.is_file():
            raise FileNotFoundError(f"Existing JSON file not found: {DATA_FILE}" )

        try:
            with DATA_FILE.open("r", encoding="utf-8") as file:
                data = json.load(file)
        except json.JSONDecodeError as error:
            raise ValueError(f"Existing JSON file contains invalid JSON: {error}") from error

        if not isinstance(data, dict):
            raise ValueError("The existing JSON file must contain a JSON object.")
        
        return data

    def save(self, data: dict[str, Any]) -> str:
        if not DATA_FILE.is_file():
            raise FileNotFoundError(f"Existing JSON file not found: {DATA_FILE}")

        temp_file = DATA_FILE.with_suffix(".tmp")

        try:
            with temp_file.open("w", encoding="utf-8") as file:
                json.dump( data,  file,indent=4, ensure_ascii=False, )
                file.write("\n")

            temp_file.replace(DATA_FILE)

        finally:
            if temp_file.exists():
                temp_file.unlink()
        print(f"Updated JSON file: {DATA_FILE.resolve()}")
        return str(DATA_FILE.resolve())
    