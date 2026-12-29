from sqlalchemy import Column, Date, Float, Integer, String

from .database import Base


class Expense(Base):
    """Database table storing individual expense records."""

    __tablename__ = "expenses"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, nullable=False)
    amount = Column(Float, nullable=False)
    category = Column(String, nullable=False, index=True)
    date = Column(Date, nullable=False)
