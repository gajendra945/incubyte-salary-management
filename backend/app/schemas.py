from datetime import date
from typing import Optional

from pydantic import BaseModel, Field


class EmployeeBase(BaseModel):
    full_name: str = Field(..., min_length=1)
    job_title: str
    country: str
    salary: float = Field(..., ge=0)
    department: str


class EmployeeCreate(EmployeeBase):
    pass


class EmployeeUpdate(BaseModel):
    full_name: Optional[str] = None
    job_title: Optional[str] = None
    country: Optional[str] = None
    salary: Optional[float] = Field(None, ge=0)
    department: Optional[str] = None


class EmployeeOut(EmployeeBase):
    id: int
    hire_date: date

    model_config = {"from_attributes": True}


class CountrySalaryInsight(BaseModel):
    country: str
    count: int
    minimum_salary: float
    maximum_salary: float
    average_salary: float


class JobTitleSalaryInsight(BaseModel):
    country: str
    job_title: str
    average_salary: float
