from datetime import date


def test_crud_cycle(client):
    create_payload = {
        "full_name": "Aditi Sharma",
        "job_title": "Software Engineer",
        "country": "India",
        "department": "Engineering",
        "salary": 85000,
    }

    create_response = client.post("/employees", json=create_payload)
    assert create_response.status_code == 201
    employee = create_response.json()
    assert employee["id"] > 0
    assert employee["full_name"] == create_payload["full_name"]
    assert employee["hire_date"] == date.today().isoformat()

    employee_id = employee["id"]
    get_response = client.get(f"/employees/{employee_id}")
    assert get_response.status_code == 200
    assert get_response.json()["job_title"] == create_payload["job_title"]

    update_response = client.put(
        f"/employees/{employee_id}",
        json={"salary": 90000, "job_title": "Senior Software Engineer"},
    )
    assert update_response.status_code == 200
    updated = update_response.json()
    assert updated["salary"] == 90000
    assert updated["job_title"] == "Senior Software Engineer"

    list_response = client.get("/employees")
    assert list_response.status_code == 200
    assert any(item["id"] == employee_id for item in list_response.json())

    delete_response = client.delete(f"/employees/{employee_id}")
    assert delete_response.status_code == 204

    not_found_response = client.get(f"/employees/{employee_id}")
    assert not_found_response.status_code == 404
