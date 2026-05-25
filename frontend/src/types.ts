export interface Employee {
  id: number;
  full_name: string;
  job_title: string;
  country: string;
  department: string;
  salary: number;
  hire_date: string;
}

export interface CountrySalaryInsight {
  country: string;
  count: number;
  minimum_salary: number;
  maximum_salary: number;
  average_salary: number;
}

export interface JobTitleSalaryInsight {
  country: string;
  job_title: string;
  average_salary: number;
}
