import { useEffect, useState } from "react";
import {
  Box,
  Card,
  CardContent,
  Container,
  Grid,
  Typography,
  Alert,
  CircularProgress,
} from "@mui/material";

import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import SupportAgentIcon from "@mui/icons-material/SupportAgent";
import PeopleAltIcon from "@mui/icons-material/PeopleAlt";
import AssignmentTurnedInIcon from "@mui/icons-material/AssignmentTurnedIn";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import HandshakeIcon from "@mui/icons-material/Handshake";
import SchoolIcon from "@mui/icons-material/School";
import BrushIcon from "@mui/icons-material/Brush";

import jobService from "../services/jobService";
import colors from "../theme/colors";

// Map category names to icons
const iconMap = {
  Marketing: <EmailOutlinedIcon sx={{ fontSize: 45, color: colors.primary }} />,
  Customer_Service: (
    <SupportAgentIcon sx={{ fontSize: 45, color: colors.primary }} />
  ),
  Human_Resource: (
    <PeopleAltIcon sx={{ fontSize: 45, color: colors.primary }} />
  ),
  Project_Management: (
    <AssignmentTurnedInIcon sx={{ fontSize: 45, color: colors.primary }} />
  ),
  Business_Development: (
    <TrendingUpIcon sx={{ fontSize: 45, color: colors.primary }} />
  ),
  Sales_and_Communication: (
    <HandshakeIcon sx={{ fontSize: 45, color: colors.primary }} />
  ),
  Teaching_and_Education: (
    <SchoolIcon sx={{ fontSize: 45, color: colors.primary }} />
  ),
  Design_and_Creative: (
    <BrushIcon sx={{ fontSize: 45, color: colors.primary }} />
  ),
};

function CategorySection() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;

    const fetchCategories = async () => {
      try {
        const entries = await jobService.getCategories();
        const categoryArray = entries.map(([title, jobs]) => ({
          title: String(title).replace(/_/g, " "),
          key: String(title),
          jobs,
          icon:
            iconMap[title] || (
              <EmailOutlinedIcon
                sx={{ fontSize: 45, color: colors.primary }}
              />
            ),
        }));

        if (isMounted) {
          setCategories(categoryArray);
        }
      } catch (requestError) {
        if (isMounted) {
          setError(
            requestError.response?.data?.message ||
              requestError.message ||
              "Unable to load job categories."
          );
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchCategories();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <Box component="section" sx={{ py: { xs: 7, md: 9 }, bgcolor: colors.white }}>
    <Container maxWidth="lg">
      <Typography variant="overline" display="block" textAlign="center" color="primary" fontWeight={700} letterSpacing=".14em">
        Find your fit
      </Typography>
      <Typography variant="h3" sx={{ mb: 1, textAlign: "center" }}>
        Explore by category
      </Typography>
      <Typography color="text.secondary" textAlign="center" sx={{ mb: 5 }}>
        Discover roles that match your skills and ambitions.
      </Typography>

      {loading ? (
        <Box display="flex" justifyContent="center" py={4}>
          <CircularProgress />
        </Box>
      ) : error ? (
        <Alert severity="error">{error}</Alert>
      ) : (
        <Grid container spacing={3}>
          {categories.map((category) => (
            <Grid size={{ xs: 12, sm: 6, md: 3 }} key={category.key}>
              <Card
                elevation={3}
                sx={{
                  height: "100%",
                  minHeight: 224,
                  display: "flex",
                  textAlign: "center",
                  p: { xs: 2, md: 2.5 },
                  transition: "transform 180ms ease, box-shadow 180ms ease, border-color 180ms ease",
                  "&:hover": {
                    transform: "translateY(-4px)",
                    boxShadow: "0 16px 32px rgba(15, 23, 42, .09)",
                    borderColor: "#BFDBFE",
                  },
                }}
              >
                <CardContent
                  sx={{
                    flex: 1,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                  }}
                >
                  <Box sx={{ width: 72, height: 72, mx: "auto", mb: 2, display: "grid", placeItems: "center", borderRadius: 3, bgcolor: colors.primaryTint }}>
                    {category.icon}
                  </Box>

                  <Typography variant="h6" fontWeight={600}>
                    {category.title}
                  </Typography>

                  <Typography color="text.secondary" mt={1} variant="body2">
                    {category.jobs} Jobs
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}
    </Container>
    </Box>
  );
}

export default CategorySection;