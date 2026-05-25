from sqlalchemy import Column, Integer, String, Float, Date
from sqlalchemy.sql import func

from .database import Base


class Employee(Base):
    __tablename__ = "employees"

    id = Column(Integer, primary_key=True, index=True)
    full_name = Column(String, index=True, nullable=False)
    job_title = Column(String, index=True, nullable=False)
    country = Column(String, index=True, nullable=False)
    salary = Column(Float, nullable=False)
    department = Column(String, nullable=False)
    hire_date = Column(Date, server_default=func.current_date(), nullable=False)
