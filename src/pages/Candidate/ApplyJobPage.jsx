import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  Alert,
  Box,
  Button,
  Container,
  Paper,
  TextField,
  Typography,
} from "@mui/material";
import Layout from "../../components/Layout";
import candidateService from "../../services/candidateService";

function ApplyJobPage() {
  const { jobId } = useParams();
  const navigate = useNavigate();
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleApply = async (event) => {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      await candidateService.applyToJob(jobId, { message });
      setSubmitted(true);
    } catch (requestError) {
      setError(
        requestError.response?.data?.message ||
          JSON.stringify(requestError.response?.data) ||
          requestError.message ||
          "Unable to submit your application."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <Container maxWidth="sm" sx={{ py: 8 }}>
        <Paper sx={{ p: 4 }}>
          <Typography variant="h4" fontWeight="bold" mb={2}>
            Apply for Job
          </Typography>
          {error && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {error}
            </Alert>
          )}
          {submitted ? (
            <>
              <Alert severity="success" sx={{ mb: 2 }}>
                Your application was submitted.
              </Alert>
              <Button onClick={() => navigate("/candidate/applied-jobs")}>
                View Applied Jobs
              </Button>
            </>
          ) : (
            <Box component="form" onSubmit={handleApply}>
              <Typography color="text.secondary" mb={2}>
                Your application will include the details saved in your
                candidate profile.
              </Typography>
              <TextField
                name="message"
                label="Message to the company"
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                required
                fullWidth
                multiline
                minRows={5}
                inputProps={{ maxLength: 2000 }}
                margin="normal"
              />
              <Box display="flex" gap={2} mt={2}>
                <Button type="submit" variant="contained" disabled={loading}>
                  {loading ? "Submitting..." : "Submit Application"}
                </Button>
                <Button
                  type="button"
                  onClick={() => navigate("/candidate/jobs")}
                  disabled={loading}
                >
                  Cancel
                </Button>
              </Box>
            </Box>
          )}
        </Paper>
      </Container>
    </Layout>
  );
}

export default ApplyJobPage;
