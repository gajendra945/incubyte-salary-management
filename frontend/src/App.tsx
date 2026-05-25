import { useEffect, useMemo, useState } from "react";
import {
  AppBar,
  Box,
  Button,
  Container,
  CssBaseline,
  Grid,
  Paper,
  TextField,
  Toolbar,
  Typography,
  Snackbar,
  Alert,
} from "@mui/material";
import { createEmployee, deleteEmployee, getCountryInsight, getEmployees, getJobTitleInsight, updateEmployee } from "./api";
import { Employee, CountrySalaryInsight, JobTitleSalaryInsight } from "./types";
import EmployeeTable from "./components/EmployeeTable";
import EmployeeForm from "./components/EmployeeForm";
import InsightsPanel from "./components/InsightsPanel";

const defaultFormValues = {
  full_name: "",
  job_title: "",
  country: "",
  department: "",
  salary: 0,
};

const App = () => {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [editing, setEditing] = useState<Employee | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [country, setCountry] = useState("USA");
  const [jobTitle, setJobTitle] = useState("Software Engineer");
  const [countryInsight, setCountryInsight] = useState<CountrySalaryInsight | null>(null);
  const [jobTitleInsight, setJobTitleInsight] = useState<JobTitleSalaryInsight | null>(null);

  const countries = useMemo(() => Array.from(new Set([...employees.map((item) => item.country), "USA"])), [employees]);

  const loadEmployees = async () => {
    try {
      const list = await getEmployees();
      setEmployees(list);
    } catch (error) {
      setMessage("Could not load employees.");
    }
  };

  useEffect(() => {
    loadEmployees();
  }, []);

  const handleSave = async (payload: Omit<Employee, "id" | "hire_date">) => {
    try {
      if (editing) {
        const updated = await updateEmployee(editing.id, payload);
        setEmployees((prev) => prev.map((item) => (item.id === updated.id ? updated : item)));
        setMessage("Employee updated successfully.");
      } else {
        const created = await createEmployee(payload);
        setEmployees((prev) => [created, ...prev]);
        setMessage("Employee created successfully.");
      }
      setEditing(null);
    } catch (error) {
      setMessage("Could not save employee.");
    }
  };

  const handleEdit = (employee: Employee) => {
    setEditing(employee);
  };

  const handleDelete = async (id: number) => {
    try {
      await deleteEmployee(id);
      setEmployees((prev) => prev.filter((item) => item.id !== id));
      setMessage("Employee deleted successfully.");
    } catch (error) {
      setMessage("Could not delete employee.");
    }
  };

  const refreshCountryInsight = async () => {
    try {
      const insight = await getCountryInsight(country);
      setCountryInsight(insight);
    } catch (error) {
      setCountryInsight(null);
      setMessage("No country insight available for selected country.");
    }
  };

  const refreshJobTitleInsight = async () => {
    try {
      const insight = await getJobTitleInsight(country, jobTitle);
      setJobTitleInsight(insight);
    } catch (error) {
      setJobTitleInsight(null);
      setMessage("No job title insight available for selected combination.");
    }
  };

  return (
    <>
      <CssBaseline />
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6">Salary Management</Typography>
        </Toolbar>
      </AppBar>
      <Container sx={{ mt: 4, mb: 4 }}>
        <Grid container spacing={3}>
          <Grid item xs={12} md={4}>
            <Paper sx={{ p: 3 }}>
              <Typography variant="h6" gutterBottom>
                {editing ? "Update Employee" : "Add Employee"}
              </Typography>
              <EmployeeForm
                initialValues={editing ?? defaultFormValues}
                onCancel={() => setEditing(null)}
                onSave={handleSave}
              />
            </Paper>
          </Grid>

          <Grid item xs={12} md={8}>
            <Paper sx={{ p: 3, mb: 3 }}>
              <Typography variant="h6" gutterBottom>
                Salary Insights
              </Typography>
              <InsightsPanel
                country={country}
                jobTitle={jobTitle}
                countries={countries}
                onCountryChange={setCountry}
                onJobTitleChange={setJobTitle}
                onFetchCountry={refreshCountryInsight}
                onFetchJobTitle={refreshJobTitleInsight}
                countryInsight={countryInsight}
                jobTitleInsight={jobTitleInsight}
              />
            </Paper>
            <Paper sx={{ p: 3 }}>
              <Typography variant="h6" gutterBottom>
                Employees
              </Typography>
              <EmployeeTable employees={employees} onEdit={handleEdit} onDelete={handleDelete} />
            </Paper>
          </Grid>
        </Grid>
      </Container>
      <Snackbar
        open={Boolean(message)}
        autoHideDuration={4000}
        onClose={() => setMessage(null)}
      >
        <Alert severity="info" onClose={() => setMessage(null)}>
          {message}
        </Alert>
      </Snackbar>
    </>
  );
};

export default App;
