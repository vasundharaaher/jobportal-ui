import { useEffect, useState } from "react";
import {
  Alert,
  Button,
  Container,
  Typography,
} from "@mui/material";
import {
  Bookmark,
  BookmarkAdd,
} from "@mui/icons-material";
import { Link } from "react-router-dom";
import jobService from "../services/jobService";
import candidateService from "../services/candidateService";
import colors from "../theme/colors";
import JobCard from "./JobCard";
import useCandidateSavedJobs from "../hooks/useCandidateSavedJobs";

function AllJob({ audience = "public" }) {
  const [jobs, setJobs] = useState([]);
  const [error, setError] = useState("");
  const {
    savedJobs,
    savingJobIds,
    error: savedJobsError,
    toggleSavedJob,
  } = useCandidateSavedJobs(audience === "candidate");

  useEffect(() => {
    let isMounted = true;

    const fetchJobs = async () => {
      try {
        setError("");
        if (audience === "candidate") {
          const jobList = await candidateService.getJobs();
          if (isMounted) {
            setJobs(jobList);
          }
        } else {
          const jobList = await jobService.getJobs();
          if (isMounted) {
            setJobs(jobList);
          }
        }
      } catch (requestError) {
        console.error("Error fetching jobs:", requestError);
        if (isMounted) {
          setError(
            requestError.response?.data?.message ||
              requestError.response?.data?.detail ||
              requestError.message ||
              "Unable to load jobs."
          );
        }
      }
    };

    fetchJobs();

    return () => {
      isMounted = false;
    };
  }, [audience]);

  return (
    <>
      {/* Hero Section */}
      {/* <Box
        sx={{
          bgcolor: colors.darkBackground,
          color: colors.white,
          py: 8,
          textAlign: "center",
        }}
      >
        <Container>
          <Typography variant="h3" fontWeight="bold">
            Job List
          </Typography>

          <Typography sx={{ mt: 2 }}>
            Home / Pages / Job List
          </Typography>
        </Container>
      </Box> */}

      {/* Jobs */}
    <Container maxWidth="lg" sx={{ py: 6 }}>
      {(error || savedJobsError) && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error || savedJobsError}
        </Alert>
      )}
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
      ) : (
        jobs.map((job) => (
          <JobCard
            key={job.id}
            job={job}
            showDetailsLink
            deadline={job.deadline || "01 Jan 2045"}
            actions={
              <>
                {audience === "candidate" && (
                  <Button
                    variant={savedJobs[String(job.id)] ? "contained" : "outlined"}
                    color="primary"
                    aria-label={
                      savedJobs[String(job.id)]
                        ? `Remove ${job.jobname} from saved jobs`
                        : `Save ${job.jobname}`
                    }
                    title={
                      savedJobs[String(job.id)]
                        ? "Remove from saved jobs"
                        : "Save job"
                    }
                    onClick={() => toggleSavedJob(job.id)}
                    disabled={Boolean(savingJobIds[String(job.id)])}
                  >
                    {savedJobs[String(job.id)] ? <Bookmark /> : <BookmarkAdd />}
                  </Button>
                )}
                <Button
                  component={Link}
                  to={`/apply/${job.id}`}
                  variant="contained"
                  sx={{
                    bgcolor: colors.primary,
                    "&:hover": {
                      bgcolor: colors.primaryHover,
                    },
                  }}
                >
                  Apply Now
                </Button>
              </>
            }
          />
        ))
      )}
    </Container>
    </>
  );
}

export default AllJob;