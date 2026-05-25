import { Box, Button, Card, CardContent, Grid, MenuItem, TextField, Typography } from "@mui/material";
import { CountrySalaryInsight, JobTitleSalaryInsight } from "../types";

interface Props {
  country: string;
  jobTitle: string;
  countries: string[];
  onCountryChange: (value: string) => void;
  onJobTitleChange: (value: string) => void;
  onFetchCountry: () => void;
  onFetchJobTitle: () => void;
  countryInsight: CountrySalaryInsight | null;
  jobTitleInsight: JobTitleSalaryInsight | null;
}

const InsightsPanel = ({
  country,
  jobTitle,
  countries,
  onCountryChange,
  onJobTitleChange,
  onFetchCountry,
  onFetchJobTitle,
  countryInsight,
  jobTitleInsight,
}: Props) => (
  <Box sx={{ display: "grid", gap: 2 }}>
    <Grid container spacing={2}>
      <Grid item xs={12} md={6}>
        <TextField
          label="Country"
          select
          value={country}
          onChange={(e) => onCountryChange(e.target.value)}
          fullWidth
        >
          {countries.map((option) => (
            <MenuItem key={option} value={option}>
              {option}
            </MenuItem>
          ))}
        </TextField>
      </Grid>
      <Grid item xs={12} md={6}>
        <TextField
          label="Job Title"
          value={jobTitle}
          onChange={(e) => onJobTitleChange(e.target.value)}
          fullWidth
        />
      </Grid>
    </Grid>
    <Grid container spacing={2}>
      <Grid item xs={12} md={6}>
        <Button variant="contained" fullWidth onClick={onFetchCountry}>
          Fetch Country Salary Summary
        </Button>
      </Grid>
      <Grid item xs={12} md={6}>
        <Button variant="outlined" fullWidth onClick={onFetchJobTitle}>
          Fetch Job Title Average
        </Button>
      </Grid>
    </Grid>

    <Grid container spacing={2}>
      <Grid item xs={12} md={6}>
        <Card>
          <CardContent>
            <Typography variant="subtitle1" gutterBottom>
              Country Overview
            </Typography>
            {countryInsight ? (
              <Box>
                <Typography>Employees: {countryInsight.count}</Typography>
                <Typography>Min Salary: ${countryInsight.minimum_salary.toLocaleString()}</Typography>
                <Typography>Max Salary: ${countryInsight.maximum_salary.toLocaleString()}</Typography>
                <Typography>Avg Salary: ${countryInsight.average_salary.toLocaleString()}</Typography>
              </Box>
            ) : (
              <Typography color="text.secondary">No insight loaded.</Typography>
            )}
          </CardContent>
        </Card>
      </Grid>
      <Grid item xs={12} md={6}>
        <Card>
          <CardContent>
            <Typography variant="subtitle1" gutterBottom>
              Job Title Insight
            </Typography>
            {jobTitleInsight ? (
              <Box>
                <Typography>{jobTitleInsight.job_title} in {jobTitleInsight.country}</Typography>
                <Typography>Avg Salary: ${jobTitleInsight.average_salary.toLocaleString()}</Typography>
              </Box>
            ) : (
              <Typography color="text.secondary">No insight loaded.</Typography>
            )}
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  </Box>
);

export default InsightsPanel;
