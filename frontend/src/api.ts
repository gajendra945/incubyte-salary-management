import axios from "axios";
import { Employee, CountrySalaryInsight, JobTitleSalaryInsight } from "./types";

const client = axios.create({
  baseURL: "http://127.0.0.1:8000",
  timeout: 5000,
});

export const getEmployees = async (): Promise<Employee[]> => {
  const response = await client.get<Employee[]>("/employees");
  return response.data;
};

export const createEmployee = async (employee: Omit<Employee, "id" | "hire_date">): Promise<Employee> => {
  const response = await client.post<Employee>("/employees", employee);
  return response.data;
};

export const updateEmployee = async (id: number, employee: Partial<Employee>): Promise<Employee> => {
  const response = await client.put<Employee>(`/employees/${id}`, employee);
  return response.data;
};

export const deleteEmployee = async (id: number): Promise<void> => {
  await client.delete(`/employees/${id}`);
};

export const getCountryInsight = async (country: string): Promise<CountrySalaryInsight> => {
  const response = await client.get<CountrySalaryInsight>(`/insights/country/${encodeURIComponent(country)}`);
  return response.data;
};

export const getJobTitleInsight = async (country: string, job_title: string): Promise<JobTitleSalaryInsight> => {
  const response = await client.get<JobTitleSalaryInsight>("/insights/job-title", {
    params: { country, job_title },
  });
  return response.data;
};
