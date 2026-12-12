import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  Alert,
  Box,
  Button,
  Chip,
  CircularProgress,
  Container,
  Divider,
  Grid,
  Paper,
  Stack,
  Typography,
} from "@mui/material";
import { ArrowBack, AccessTime, LocationOn, Business } from "@mui/icons-material";
import Layout from "../components/Layout";
import jobService from "../services/jobService";
import colors from "../theme/colors";

function DetailSection({ title, children }) {
  return (
    <Box component="section">
      <Typography variant="h6" sx={{ mb: 1.5 }}>
        {title}
      </Typography>
      <Typography
        color="text.secondary"
        sx={{ whiteSpace: "pre-line", lineHeight: 1.8, overflowWrap: "anywhere" }}
      >
        {children || "Not provided"}
      </Typography>
    </Box>
  );
}

function JobDetailPage() {
  const { jobId } = useParams();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;

    const fetchJob = async () => {
      setLoading(true);
      setError("");

      try {
        const jobDetails = await jobService.getJobDetail(jobId);
        if (isMounted) {
          setJob(jobDetails);
        }
      } catch (requestError) {
        if (isMounted) {
          setError(
            requestError.response?.status === 404
              ? "This job could not be found or is no longer available."
              : requestError.response?.data?.message ||
                  requestError.message ||
                  "Unable to load job details."
          );
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchJob();
    return () => {
      isMounted = false;
    };
  }, [jobId]);

  return (
    <Layout>
      <Box component="main" sx={{ minHeight: "70vh", bgcolor: colors.page, py: { xs: 4, md: 6 } }}>
        <Container maxWidth="md">
          <Button
            component={Link}
            to="/joblist"
            startIcon={<ArrowBack />}
            sx={{ mb: 3 }}
          >
            Back to jobs
          </Button>

          {loading ? (
            <Box display="flex" justifyContent="center" py={10}>
              <CircularProgress />
            </Box>
          ) : error ? (
            <Alert severity="error">{error}</Alert>
          ) : job ? (
            <Paper
              elevation={0}
              sx={{
                p: { xs: 2.5, sm: 4, md: 5 },
                border: `1px solid ${colors.border}`,
                borderRadius: { xs: 3, md: 4 },
              }}
            >
              <Stack
                direction={{ xs: "column", sm: "row" }}
                justifyContent="space-between"
                alignItems={{ xs: "stretch", sm: "flex-start" }}
                spacing={2.5}
              >
                <Box sx={{ minWidth: 0 }}>
                  <Typography variant="overline" color="primary" fontWeight={700} letterSpacing=".12em">
                    Job opportunity
                  </Typography>
                  <Typography variant="h3" sx={{ mt: 0.5, overflowWrap: "anywhere" }}>
                    {job.jobname}
                  </Typography>
                  <Typography variant="h6" color="text.secondary" sx={{ mt: 1 }}>
                    {job.companyname}
                  </Typography>
                </Box>
                <Button
                  component={Link}
                  to={`/apply/${job.id}`}
                  variant="contained"
                  size="medium"
                  sx={{ flexShrink: 0, alignSelf: "flex-start" }}
                >
                  Apply now
                </Button>
              </Stack>

              <Stack direction="row" flexWrap="wrap" gap={1} sx={{ mt: 3 }}>
                {job.job_type && (
                  <Chip icon={<AccessTime />} label={job.job_type} variant="outlined" />
                )}
                {job.location && (
                  <Chip icon={<LocationOn />} label={job.location} variant="outlined" />
                )}
                {job.jobcategory && (
                  <Chip icon={<Business />} label={job.jobcategory} variant="outlined" />
                )}
              </Stack>

              <Divider sx={{ my: 4 }} />
              <Grid container spacing={{ xs: 3, md: 4 }}>
                <Grid size={12}>
                  <DetailSection title="About the role">
                    {job.jobdescription}
                  </DetailSection>
                </Grid>
                <Grid size={{ xs: 12, md: 6 }}>
                  <DetailSection title="Qualifications">
                    {job.qualification}
                  </DetailSection>
                </Grid>
                <Grid size={{ xs: 12, md: 6 }}>
                  <DetailSection title="Responsibilities">
                    {job.responsibilties}
                  </DetailSection>
                </Grid>
              </Grid>

              <Divider sx={{ my: 4 }} />
              <Typography variant="h6" sx={{ mb: 2 }}>
                Compensation and company
              </Typography>
              <Grid container spacing={2.5}>
                {[
                  ["Salary", job.salarypackage],
                  ["Experience", job.experience ? `${job.experience} years` : ""],
                  ["Company address", job.companyaddress],
                  ["Company email", job.companyemail],
                  ["Company contact", job.companycontact],
                  ["Company website", job.companywebsite],
                ].map(([label, value]) => (
                  <Grid size={{ xs: 12, sm: 6 }} key={label}>
                    <Typography variant="body2" color="text.secondary">
                      {label}
                    </Typography>
                    <Typography sx={{ mt: 0.5, overflowWrap: "anywhere" }}>
                      {value || "Not provided"}
                    </Typography>
                  </Grid>
                ))}
              </Grid>

              <Divider sx={{ my: 4 }} />
              <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5}>
                <Button
                  component={Link}
                  to={`/apply/${job.id}`}
                  variant="contained"
                  size="large"
                >
                  Apply for this job
                </Button>
                <Button component={Link} to="/joblist" variant="outlined" size="large">
                  Browse other jobs
                </Button>
              </Stack>
            </Paper>
          ) : null}
        </Container>
      </Box>
    </Layout>
  );
}

export default JobDetailPage;
