import {
  Alert,
  Box,
  Button,
  Chip,
  Container,
  Tab,
  Tabs,
  Typography,
  Stack,
} from "@mui/material";
import { Link } from "react-router-dom";
import {
  Bookmark,
  BookmarkAdd,
} from "@mui/icons-material";
import { useState, useEffect } from "react";
import jobService from "../services/jobService";
import colors from "../theme/colors";
import JobCard from "./JobCard";
import { getStoredAccessToken, getStoredUser, normalizeRole } from "../services/authSession";
import useCandidateSavedJobs from "../hooks/useCandidateSavedJobs";


function JobList() {
  const [jobs, setJobs] = useState([]);
  const [selectedFilter, setSelectedFilter] = useState("featured");
  const user = getStoredUser();
  const canSaveJobs =
    Boolean(getStoredAccessToken()) &&
    normalizeRole(user?.role) === "candidate";
  const {
    savedJobs,
    savingJobIds,
    loading: savedJobsLoading,
    error: savedJobsError,
    toggleSavedJob,
  } = useCandidateSavedJobs(canSaveJobs);

  const visibleJobs =
    selectedFilter === "featured"
      ? jobs
      : jobs.filter(
          (job) =>
            job.job_type?.trim().toLowerCase() === selectedFilter
        );

  useEffect(() => {
  const fetchJobs = async () => {
    try {
      const jobs = await jobService.getJobs();
      setJobs(jobs);
    } catch (error) {
      console.error("Error fetching jobs:", error);
    }
  };

    fetchJobs();
  }, []);

  return (
    <Box component="section" sx={{ py: { xs: 7, md: 9 }, bgcolor: colors.page }}>
    <Container maxWidth="lg">
      {savedJobsError && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {savedJobsError}
        </Alert>
      )}
      <Stack direction={{ xs: "column", sm: "row" }} alignItems={{ xs: "flex-start", sm: "flex-end" }} justifyContent="space-between" spacing={2} sx={{ mb: 4 }}>
        <Box>
          <Typography variant="overline" display="block" color="primary" fontWeight={700} letterSpacing=".14em">
            Make your next move
          </Typography>
          <Typography variant="h3">Featured opportunities</Typography>
          <Typography color="text.secondary" sx={{ mt: 1 }}>
            Find a role where you can do your best work.
          </Typography>
        </Box>
        {visibleJobs.length > 0 && <Chip label={`${visibleJobs.length} open ${visibleJobs.length === 1 ? "role" : "roles"}`} color="primary" variant="outlined" />}
      </Stack>
      <Tabs
        value={selectedFilter}
        onChange={(_, value) => setSelectedFilter(value)}
        variant="scrollable"
        scrollButtons="auto"
        allowScrollButtonsMobile
        aria-label="Filter jobs by employment type"
        sx={{
          mb: 3,
          borderBottom: `1px solid ${colors.border}`,
          "& .MuiTab-root": { minHeight: 48, textTransform: "none", fontWeight: 650 },
        }}
      >
        <Tab value="featured" label="Featured Jobs" />
        <Tab value="full time" label="Full Time" />
        <Tab value="part time" label="Part Time" />
      </Tabs>
 {visibleJobs.length === 0 ? (
        <Typography
          variant="h6"
          align="center"
          color={colors.darkSurface}
          mt={5}
        >
          {jobs.length === 0
            ? "No jobs found"
            : `No ${selectedFilter} jobs found`}
        </Typography>
      ) : 
      
      visibleJobs.map((job) => (
        <JobCard
          key={job.id}
          job={job}
          showDetailsLink
          titleVariant="h5"
          deadline={job.deadline}
          actions={
            <>
              <Button
                variant={savedJobs[String(job.id)] ? "contained" : "outlined"}
                color="primary"
                aria-label={
                  savedJobs[String(job.id)]
                    ? `Remove ${job.jobname} from saved jobs`
                    : `Save ${job.jobname}`
                }
                title={
                  canSaveJobs
                    ? savedJobs[String(job.id)]
                      ? "Remove from saved jobs"
                      : "Save job"
                    : "Sign in with a candidate account to save jobs"
                }
                onClick={() => toggleSavedJob(job.id)}
                disabled={
                  !canSaveJobs ||
                  savedJobsLoading ||
                  Boolean(savingJobIds[String(job.id)])
                }
              >
                {savedJobs[String(job.id)] ? <Bookmark /> : <BookmarkAdd />}
              </Button>
              <Button
                component={Link}
                to={`/apply/${job.id}`}
                variant="contained"
                sx={{
                  background: colors.primary,
                  "&:hover": {
                    background: colors.primaryHover,
                  },
                }}
              >
                Apply Now
              </Button>
            </>
          }
        />
      ))}

      <Box sx={{ textAlign: "center", mt: 4 }}>
        <Button
          component={Link}
          to="/joblist"
          variant="contained"
          size="large"
          sx={{
            background: colors.primary,
            px: 5,
            "&:hover": {
              background: colors.primaryHover,
            },
          }}
        >
          Browse More Jobs
        </Button>
      </Box>
    </Container>
    </Box>
  );
}

export default JobList;