import { useState, useEffect } from "react";
import {
  Box,
  Container,
  Grid,
  Paper,
  Typography,
  TextField,
  Button,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Alert,
  CircularProgress,
  Divider,
  Stack,
} from "@mui/material";
import {  ArrowBack as ArrowBackIcon } from "@mui/icons-material";
import companyService from "../../services/companyService";
import Layout from "../../components/Layout";
import { useNavigate } from "react-router-dom";
import colors from "../../theme/colors";

const PostJobPage = () => {
  const navigate = useNavigate();
  const [profileLoading, setProfileLoading] = useState(true);
  
  const [jobFormData, setJobFormData] = useState({
    jobname: "",
    companyname: "",
    companyaddress: "",
    jobdescription: "",
    qualification: "",
    responsibilties: "",
    location: "",
    companywebsite: "",
    companyemail: "",
    companycontact: "",
    salarypackage: "",
    experience: "",
    job_type: "Full Time",
    jobcategory: "IT & Software",
  });
  
  const [postMsg, setPostMsg] = useState({ type: "", text: "" });
  const [postLoading, setPostLoading] = useState(false);

  useEffect(() => {
    const fetchCompanyProfile = async () => {
      try {
        const data = await companyService.getProfile();
        setJobFormData((prev) => ({
          ...prev,
          companyname: data.company_name || "",
          companyaddress: data.address || "",
          companywebsite: data.website || "",
          companyemail: data.email || "",
          companycontact: data.contact || "",
        }));
      } catch (error) {
        console.error("Failed to load company profile", error);
      } finally {
        setProfileLoading(false);
      }
    };
    fetchCompanyProfile();
  }, []);

  const handleJobFormChange = (e) => {
    const { name, value } = e.target;
    setJobFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleJobSubmit = async (e) => {
    e.preventDefault();
    setPostMsg({ type: "", text: "" });
    setPostLoading(true);

    try {
      const response = await companyService.postJob(jobFormData);
      if (response.data.success) {
        setPostMsg({ type: "success", text: "Job posted successfully!" });
        setJobFormData((prev) => ({
          ...prev,
          jobname: "",
          jobdescription: "",
          qualification: "",
          responsibilties: "",
          location: "",
          salarypackage: "",
          experience: "",
         
        }));
      } else {
        setPostMsg({ type: "error", text: response.data.message || "Failed to post job." });
      }
    } catch (error) {
      console.error(error);
      setPostMsg({
        type: "error",
        text: error.response?.data?.message || "Error posting job. Please check all fields.",
      });
    } finally {
      setPostLoading(false);
    }
  };

  return (
    <Layout>
      <Box component="main" sx={{ minHeight: "70vh", bgcolor: colors.page, pb: { xs: 5, md: 8 } }}>
      <Container maxWidth="lg">
        <Stack
          direction={{ xs: "column-reverse", sm: "row" }}
          justifyContent="space-between"
          alignItems={{ xs: "stretch", sm: "center" }}
          spacing={2}
          sx={{ py: { xs: 3, md: 4 } }}
        >
          <Box>
            <Typography variant="overline" color="primary" fontWeight={700} letterSpacing=".14em">
              Company workspace
            </Typography>
            <Typography variant="h3" sx={{ mt: 0.5 }}>
              Post a new job
            </Typography>
            <Typography color="text.secondary" sx={{ mt: 1 }}>
              Add the role details and reach candidates who fit your team.
            </Typography>
          </Box>
          <Button
            startIcon={<ArrowBackIcon />}
            onClick={() => navigate("/dashboard")}
            variant="outlined"
            sx={{ alignSelf: { xs: "flex-start", sm: "center" }, bgcolor: colors.white }}
          >
            Back to dashboard
          </Button>
        </Stack>

        {profileLoading ? (
          <Box display="flex" justifyContent="center" py={8}>
            <CircularProgress />
          </Box>
        ) : (
          <Paper
            elevation={0}
            sx={{
              p: { xs: 2, sm: 3, md: 4 },
              border: `1px solid ${colors.border}`,
              borderRadius: { xs: 3, md: 4 },
            }}
          >
            {postMsg.text && (
              <Alert severity={postMsg.type} sx={{ mb: 3 }}>
                {postMsg.text}
              </Alert>
            )}

            <Box component="form" onSubmit={handleJobSubmit}>
              <Box component="section" sx={{ mb: 4 }}>
                <Typography variant="h6">Role details</Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5, mb: 2.5 }}>
                  Start with the title, category, and employment details.
                </Typography>
                <Grid container spacing={2.5}>
                  <Grid size={{ xs: 12, md: 6 }}>
                    <TextField
                      fullWidth
                      required
                      label="Job title"
                      name="jobname"
                      value={jobFormData.jobname}
                      onChange={handleJobFormChange}
                      placeholder="e.g. Senior React Developer"
                    />
                  </Grid>
                  <Grid size={{ xs: 12, md: 6 }}>
                    <FormControl fullWidth>
                      <InputLabel>Job category</InputLabel>
                      <Select
                        name="jobcategory"
                        value={jobFormData.jobcategory}
                        label="Job category"
                        onChange={handleJobFormChange}
                      >
                        <MenuItem value="IT & Software">IT & Software</MenuItem>
                        <MenuItem value="Marketing">Marketing</MenuItem>
                        <MenuItem value="Finance & Accounting">Finance & Accounting</MenuItem>
                        <MenuItem value="Sales & Business Development">Sales & Business Development</MenuItem>
                        <MenuItem value="Human Resources">Human Resources</MenuItem>
                        <MenuItem value="Engineering & Design">Engineering & Design</MenuItem>
                        <MenuItem value="Healthcare">Healthcare</MenuItem>
                        <MenuItem value="Education">Education</MenuItem>
                        <MenuItem value="Other">Other</MenuItem>
                      </Select>
                    </FormControl>
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <FormControl fullWidth>
                      <InputLabel>Job type</InputLabel>
                      <Select
                        name="job_type"
                        value={jobFormData.job_type}
                        label="Job type"
                        onChange={handleJobFormChange}
                      >
                        <MenuItem value="Full Time">Full Time</MenuItem>
                        <MenuItem value="Part Time">Part Time</MenuItem>
                        <MenuItem value="Remote">Remote</MenuItem>
                        <MenuItem value="Internship">Internship</MenuItem>
                        <MenuItem value="Contract">Contract</MenuItem>
                      </Select>
                    </FormControl>
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <TextField
                      fullWidth
                      label="Job location"
                      name="location"
                      value={jobFormData.location}
                      onChange={handleJobFormChange}
                      placeholder="e.g. Pune, Maharashtra / Remote"
                    />
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <TextField
                      fullWidth
                      label="Salary package"
                      name="salarypackage"
                      value={jobFormData.salarypackage}
                      onChange={handleJobFormChange}
                      placeholder="e.g. ₹6,00,000 - ₹9,00,000 P.A."
                    />
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <TextField
                      fullWidth
                      type="number"
                      label="Experience required (years)"
                      name="experience"
                      value={jobFormData.experience}
                      onChange={handleJobFormChange}
                      placeholder="e.g. 2"
                    />
                  </Grid>
                </Grid>
              </Box>

              <Divider sx={{ mb: 3.5 }} />

              <Box component="section" sx={{ mb: 4 }}>
                <Typography variant="h6">Company information</Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5, mb: 2.5 }}>
                  These details help candidates learn about your organization.
                </Typography>
                <Grid container spacing={2.5}>
                  <Grid size={{ xs: 12, md: 6 }}>
                    <TextField
                      fullWidth
                      required
                      label="Company name"
                      name="companyname"
                      value={jobFormData.companyname}
                      onChange={handleJobFormChange}
                    />
                  </Grid>
                  <Grid size={{ xs: 12, md: 6 }}>
                    <TextField
                      fullWidth
                      label="Company website"
                      name="companywebsite"
                      value={jobFormData.companywebsite}
                      onChange={handleJobFormChange}
                      placeholder="https://example.com"
                    />
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <TextField
                      fullWidth
                      type="email"
                      label="Company email"
                      name="companyemail"
                      value={jobFormData.companyemail}
                      onChange={handleJobFormChange}
                    />
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <TextField
                      fullWidth
                      label="Company contact"
                      name="companycontact"
                      value={jobFormData.companycontact}
                      onChange={handleJobFormChange}
                    />
                  </Grid>
                  <Grid size={12}>
                    <TextField
                      fullWidth
                      required
                      label="Company address"
                      name="companyaddress"
                      value={jobFormData.companyaddress}
                      onChange={handleJobFormChange}
                    />
                  </Grid>
                </Grid>
              </Box>

              <Divider sx={{ mb: 3.5 }} />

              <Box component="section" sx={{ mb: 4 }}>
                <Typography variant="h6">Job description</Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5, mb: 2.5 }}>
                  Be clear about the role, requirements, and day-to-day work.
                </Typography>
                <Stack spacing={2.5}>
                  <TextField
                    fullWidth
                    required
                    multiline
                    minRows={4}
                    label="About the role"
                    name="jobdescription"
                    value={jobFormData.jobdescription}
                    onChange={handleJobFormChange}
                    placeholder="Provide a comprehensive job description..."
                  />
                  <TextField
                    fullWidth
                    required
                    multiline
                    minRows={3}
                    label="Qualifications"
                    name="qualification"
                    value={jobFormData.qualification}
                    onChange={handleJobFormChange}
                    placeholder="e.g. B.E. / B.Tech in Computer Science, MCA..."
                  />
                  <TextField
                    fullWidth
                    multiline
                    minRows={3}
                    label="Responsibilities"
                    name="responsibilties"
                    value={jobFormData.responsibilties}
                    onChange={handleJobFormChange}
                    placeholder="List the key responsibilities..."
                  />
                </Stack>
              </Box>

              <Divider sx={{ my: 3.5 }} />

              <Stack direction={{ xs: "column-reverse", sm: "row" }} justifyContent="flex-end" spacing={1.5}>
                <Button
                  variant="outlined"
                  onClick={() => navigate("/dashboard")}
                  disabled={postLoading}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  variant="contained"
                  size="large"
                  disabled={postLoading}
                  startIcon={postLoading ? <CircularProgress size={18} color="inherit" /> : null}
                  sx={{ minWidth: { sm: 170 } }}
                >
                  {postLoading ? "Publishing..." : "Publish job"}
                </Button>
              </Stack>
            </Box>
          </Paper>
        )}
      </Container>
      </Box>
    </Layout>
  );
};

export default PostJobPage;
