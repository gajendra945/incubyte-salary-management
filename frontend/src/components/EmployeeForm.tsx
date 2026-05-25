import { FormEvent, useEffect, useState } from "react";
import { Box, Button, MenuItem, TextField } from "@mui/material";
import { Employee } from "../types";

const departments = ["Engineering", "Product", "People", "Finance", "Design", "Operations"];

interface Props {
  initialValues: Partial<Employee>;
  onSave: (employee: Omit<Employee, "id" | "hire_date">) => void;
  onCancel: () => void;
}

const EmployeeForm = ({ initialValues, onSave, onCancel }: Props) => {
  const [form, setForm] = useState<Omit<Employee, "id" | "hire_date">>({
    full_name: "",
    job_title: "",
    country: "",
    department: "Engineering",
    salary: 0,
  });

  useEffect(() => {
    setForm({
      full_name: initialValues.full_name ?? "",
      job_title: initialValues.job_title ?? "",
      country: initialValues.country ?? "",
      department: initialValues.department ?? "Engineering",
      salary: initialValues.salary ?? 0,
    });
  }, [initialValues]);

  const handleChange = (key: keyof typeof form, value: string | number) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    onSave(form);
  };

  return (
    <Box component="form" onSubmit={handleSubmit} sx={{ display: "grid", gap: 2 }}>
      <TextField
        label="Full name"
        value={form.full_name}
        onChange={(e) => handleChange("full_name", e.target.value)}
        required
      />
      <TextField
        label="Job title"
        value={form.job_title}
        onChange={(e) => handleChange("job_title", e.target.value)}
        required
      />
      <TextField
        label="Country"
        value={form.country}
        onChange={(e) => handleChange("country", e.target.value)}
        required
      />
      <TextField
        label="Department"
        select
        value={form.department}
        onChange={(e) => handleChange("department", e.target.value)}
      >
        {departments.map((option) => (
          <MenuItem key={option} value={option}>
            {option}
          </MenuItem>
        ))}
      </TextField>
      <TextField
        label="Salary"
        type="number"
        value={form.salary}
        onChange={(e) => handleChange("salary", Number(e.target.value))}
        inputProps={{ min: 0 }}
        required
      />
      <Box sx={{ display: "flex", gap: 2 }}>
        <Button type="submit" variant="contained" fullWidth>
          Save
        </Button>
        <Button variant="outlined" fullWidth onClick={onCancel}>
          Cancel
        </Button>
      </Box>
    </Box>
  );
};

export default EmployeeForm;
