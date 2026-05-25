import random
from pathlib import Path

from app.database import Base, SessionLocal, engine
from app.models import Employee

DATA_DIR = Path(__file__).resolve().parent / "data"
FIRST_NAMES = DATA_DIR / "first_names.txt"
LAST_NAMES = DATA_DIR / "last_names.txt"

JOB_TITLES = [
    "Software Engineer",
    "Senior Software Engineer",
    "QA Engineer",
    "Product Manager",
    "Data Scientist",
    "HR Manager",
    "Finance Analyst",
    "DevOps Engineer",
    "UX Designer",
]
COUNTRIES = ["USA", "India", "Germany", "Brazil", "Australia", "Canada", "UK", "Netherlands"]
DEPARTMENTS = ["Engineering", "Product", "People", "Finance", "Design", "Operations"]


def read_names(path: Path) -> list[str]:
    if not path.exists():
        raise FileNotFoundError(f"Missing name file: {path}")
    return [line.strip() for line in path.read_text(encoding="utf-8").splitlines() if line.strip()]


def generate_employees(count: int = 10000) -> list[Employee]:
    first_names = read_names(FIRST_NAMES)
    last_names = read_names(LAST_NAMES)
    employees: list[Employee] = []
    for i in range(count):
        full_name = f"{random.choice(first_names)} {random.choice(last_names)}"
        job_title = random.choice(JOB_TITLES)
        country = random.choice(COUNTRIES)
        department = random.choice(DEPARTMENTS)
        salary = round(random.uniform(35000, 220000), 2)
        employees.append(
            Employee(
                full_name=full_name,
                job_title=job_title,
                country=country,
                department=department,
                salary=salary,
            )
        )
    return employees


def seed_database(count: int = 10000) -> None:
    Base.metadata.create_all(bind=engine)
    with SessionLocal() as session:
        session.bulk_save_objects(generate_employees(count))
        session.commit()


if __name__ == "__main__":
    print("Seeding database with 10,000 employees...")
    seed_database(10000)
    print("Seed complete.")
