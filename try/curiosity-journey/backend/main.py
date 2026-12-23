import uvicorn
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.routes.report_routes import router as report_router

app = FastAPI(title="Curiosity Journey API",description="API for saving student curiosity reports",version="1.0.0",)

app.add_middleware(CORSMiddleware,
                   allow_origins=[
                                "http://localhost:5173",
                                "http://127.0.0.1:5173",
                    ],
                    allow_credentials=True,
                    allow_methods=["*"],
                    allow_headers=["*"],
)

app.include_router(report_router)

@app.get("/")
def home():
    return {"message": "Curiosity Journey API is running"}

if __name__ == "__main__":
    uvicorn.run("server:app",host="127.0.0.1", port=5000,reload=True,)