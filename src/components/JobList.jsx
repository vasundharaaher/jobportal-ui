import {
  Alert,
  Box,
  Button,
  Container,
  Typography,
  Tabs, 
  Tab, 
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
    <Container maxWidth="lg" sx={{ py: 8 }}>
      {savedJobsError && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {savedJobsError}
        </Alert>
      )}
      <Typography
        variant="h3"
        align="center"
        fontWeight="bold"
        gutterBottom
      >
        Job Listing
      </Typography>

     <Tabs
        value={0}
        centered
        textColor="primary"
        indicatorColor="primary"
        sx={{ mb: 5 }}
      >
        <Tab label="Featured Jobs" />
        <Tab label="Full Time" />
        <Tab label="Part Time" />
      </Tabs>
 {jobs.length === 0 ? (
        <Typography
          variant="h5"
          fontWeight="bold"
          align="center"
          color={colors.darkSurface}
          mt={5}
        >
          No jobs found
        </Typography>
      ) : 
      
      jobs.map((job) => (
        <JobCard
          key={job.id}
          job={job}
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

      <Box sx={{textAlign:"center", mt:5}}>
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
  );
}

export default JobList;