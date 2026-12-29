from datetime import date as DateType
from typing import Optional

from pydantic import BaseModel, ConfigDict, Field


class ExpenseBase(BaseModel):
    """Shared fields for creating and reading an expense."""

    title: str = Field(..., min_length=1, max_length=100)
    amount: float = Field(..., gt=0)
    category: str = Field(..., min_length=1, max_length=50)
    date: DateType


class ExpenseCreate(ExpenseBase):
    """Data required when creating a new expense (no id yet)."""


class ExpenseUpdate(BaseModel):
    """Data allowed when updating an expense (all fields optional)."""

    title: Optional[str] = Field(default=None, min_length=1, max_length=100)
    amount: Optional[float] = Field(default=None, gt=0)
    category: Optional[str] = Field(default=None, min_length=1, max_length=50)
    date: Optional[DateType] = None


class ExpenseRead(ExpenseBase):
    """Data returned by the API when reading an expense."""

    id: int

    # Lets Pydantic read fields directly from SQLAlchemy ORM objects
    model_config = ConfigDict(from_attributes=True)
