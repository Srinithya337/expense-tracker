from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from . import models  # noqa: F401 - ensures Expense model is registered before create_all
from .database import Base, engine
from .routers import expenses

# Create SQLite tables on startup if they don't exist yet
Base.metadata.create_all(bind=engine)

app = FastAPI(title="Personal Expense Tracker API")

# Allow the Vite React dev server to make requests to this backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(expenses.router)


@app.get("/")
def read_root():
    return {"message": "Personal Expense Tracker API is running"}
