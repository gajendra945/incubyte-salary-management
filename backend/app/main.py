from fastapi import Depends, FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session

from . import crud, models, schemas
from .database import Base, engine, get_db

Base.metadata.create_all(bind=engine)

app = FastAPI(title="Salary Management API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/employees", response_model=list[schemas.EmployeeOut])
def read_employees(skip: int = 0, limit: int = Query(100, le=1000), db: Session = Depends(get_db)):
    return crud.get_employees(db, skip=skip, limit=limit)


@app.get("/employees/{employee_id}", response_model=schemas.EmployeeOut)
def read_employee(employee_id: int, db: Session = Depends(get_db)):
    employee = crud.get_employee(db, employee_id)
    if employee is None:
        raise HTTPException(status_code=404, detail="Employee not found")
    return employee


@app.post("/employees", response_model=schemas.EmployeeOut, status_code=201)
def create_employee(employee: schemas.EmployeeCreate, db: Session = Depends(get_db)):
    return crud.create_employee(db, employee)


@app.put("/employees/{employee_id}", response_model=schemas.EmployeeOut)
def update_employee(employee_id: int, update: schemas.EmployeeUpdate, db: Session = Depends(get_db)):
    employee = crud.update_employee(db, employee_id, update)
    if employee is None:
        raise HTTPException(status_code=404, detail="Employee not found")
    return employee


@app.delete("/employees/{employee_id}", status_code=204)
def delete_employee(employee_id: int, db: Session = Depends(get_db)):
    deleted = crud.delete_employee(db, employee_id)
    if not deleted:
        raise HTTPException(status_code=404, detail="Employee not found")
    return None


@app.get("/insights/country/{country}", response_model=schemas.CountrySalaryInsight)
def country_insights(country: str, db: Session = Depends(get_db)):
    insight = crud.salary_summary_by_country(db, country)
    if insight is None:
        raise HTTPException(status_code=404, detail="No data for country")
    return insight


@app.get("/insights/job-title", response_model=schemas.JobTitleSalaryInsight)
def job_title_insights(country: str = Query(...), job_title: str = Query(...), db: Session = Depends(get_db)):
    insight = crud.average_salary_by_job_title_in_country(db, country, job_title)
    if insight is None:
        raise HTTPException(status_code=404, detail="No data for job title in country")
    return insight
