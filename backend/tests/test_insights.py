def test_country_insights_and_job_title(client):
    employees = [
        {
            "full_name": "Amit Patel",
            "job_title": "Product Manager",
            "country": "USA",
            "department": "Product",
            "salary": 120000,
        },
        {
            "full_name": "Sana Roy",
            "job_title": "Product Manager",
            "country": "USA",
            "department": "Product",
            "salary": 130000,
        },
        {
            "full_name": "Liam Brown",
            "job_title": "Software Engineer",
            "country": "USA",
            "department": "Engineering",
            "salary": 110000,
        },
    ]

    for employee in employees:
        response = client.post("/employees", json=employee)
        assert response.status_code == 201

    country_insight = client.get("/insights/country/USA")
    assert country_insight.status_code == 200
    summary = country_insight.json()
    assert summary["count"] == 3
    assert summary["minimum_salary"] == 110000
    assert summary["maximum_salary"] == 130000
    assert summary["average_salary"] == 120000.0

    job_title_insight = client.get(
        "/insights/job-title",
        params={"country": "USA", "job_title": "Product Manager"},
    )
    assert job_title_insight.status_code == 200
    assert job_title_insight.json()["average_salary"] == 125000.0
