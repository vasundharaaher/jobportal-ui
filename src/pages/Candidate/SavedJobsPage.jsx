import { useEffect, useState } from "react";
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Container,
  Stack,
  Typography,
} from "@mui/material";
import { Link } from "react-router-dom";
import Layout from "../../components/Layout";
import candidateService from "../../services/candidateService";
import JobCard from "../../components/JobCard";

function SavedJobsPage() {
  const [savedJobs, setSavedJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [removingId, setRemovingId] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;

    const fetchSavedJobs = async () => {
      try {
        const jobs = await candidateService.getSavedJobs();
        if (isMounted) {
          setSavedJobs(jobs);
        }
      } catch (requestError) {
        if (isMounted) {
          setError(
            requestError.response?.data?.message ||
              requestError.response?.data?.detail ||
              requestError.message ||
              "Unable to load saved jobs."
          );
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchSavedJobs();

    return () => {
      isMounted = false;
    };
  }, []);

  const handleRemove = async (savedJobId) => {
    setError("");
    setRemovingId(savedJobId);

    try {
      await candidateService.removeSavedJob(savedJobId);
      setSavedJobs((current) =>
        current.filter((savedJob) => savedJob.id !== savedJobId)
      );
    } catch (requestError) {
      setError(
        requestError.response?.data?.message ||
          requestError.response?.data?.detail ||
          requestError.message ||
          "Unable to remove saved job."
      );
    } finally {
      setRemovingId(null);
    }
  };

  return (
    <Layout>
      <Container maxWidth="md" sx={{ py: 6 }}>
        <Typography variant="h4" fontWeight="bold" mb={3}>
          Saved Jobs
        </Typography>

        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        {loading ? (
          <Box display="flex" justifyContent="center" py={5}>
            <CircularProgress />
          </Box>
        ) : savedJobs.length === 0 ? (
          <Alert severity="info">
            You haven’t saved any jobs yet. Browse jobs and select the bookmark
            icon to save one.
          </Alert>
        ) : (
          <Stack spacing={2}>
            {savedJobs.map((savedJob) => (
              <JobCard
                key={savedJob.id}
                job={{
                  id: savedJob.job_id,
                  jobname: savedJob.job_name,
                  companyname: savedJob.company_name,
                }}
                actions={
                  <>
                    <Button
                      component={Link}
                      to={`/apply/${savedJob.job_id}`}
                      variant="contained"
                    >
                      Apply
                    </Button>
                    <Button
                      variant="outlined"
                      onClick={() => handleRemove(savedJob.id)}
                      disabled={removingId === savedJob.id}
                    >
                      {removingId === savedJob.id ? "Removing..." : "Remove"}
                    </Button>
                  </>
                }
              />
            ))}
          </Stack>
        )}

        <Button component={Link} to="/candidate/jobs" sx={{ mt: 3 }}>
          Browse Jobs
        </Button>
      </Container>
    </Layout>
  );
}

export default SavedJobsPage;
