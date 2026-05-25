from sqlalchemy import func
from sqlalchemy.orm import Session

from . import models, schemas


def create_employee(db: Session, employee: schemas.EmployeeCreate) -> models.Employee:
    db_employee = models.Employee(**employee.model_dump())
    db.add(db_employee)
    db.commit()
    db.refresh(db_employee)
    return db_employee


def get_employee(db: Session, employee_id: int) -> models.Employee | None:
    return db.query(models.Employee).filter(models.Employee.id == employee_id).first()


def get_employees(db: Session, skip: int = 0, limit: int = 100) -> list[models.Employee]:
    return db.query(models.Employee).offset(skip).limit(limit).all()


def update_employee(db: Session, employee_id: int, update: schemas.EmployeeUpdate) -> models.Employee | None:
    db_employee = get_employee(db, employee_id)
    if not db_employee:
        return None
    for field, value in update.model_dump(exclude_unset=True).items():
        setattr(db_employee, field, value)
    db.commit()
    db.refresh(db_employee)
    return db_employee


def delete_employee(db: Session, employee_id: int) -> bool:
    db_employee = get_employee(db, employee_id)
    if not db_employee:
        return False
    db.delete(db_employee)
    db.commit()
    return True


def salary_summary_by_country(db: Session, country: str) -> dict | None:
    summary = (
        db.query(
            func.count(models.Employee.id).label("count"),
            func.min(models.Employee.salary).label("minimum_salary"),
            func.max(models.Employee.salary).label("maximum_salary"),
            func.avg(models.Employee.salary).label("average_salary"),
        )
        .filter(models.Employee.country == country)
        .first()
    )
    if summary is None or summary.count == 0:
        return None
    return {
        "country": country,
        "count": summary.count,
        "minimum_salary": float(summary.minimum_salary),
        "maximum_salary": float(summary.maximum_salary),
        "average_salary": float(round(summary.average_salary, 2)),
    }


def average_salary_by_job_title_in_country(db: Session, country: str, job_title: str) -> dict | None:
    summary = (
        db.query(func.avg(models.Employee.salary).label("average_salary"))
        .filter(models.Employee.country == country)
        .filter(models.Employee.job_title == job_title)
        .first()
    )
    if summary is None or summary.average_salary is None:
        return None
    return {
        "country": country,
        "job_title": job_title,
        "average_salary": float(round(summary.average_salary, 2)),
    }
