import {
  Box,
  Container,
  Grid,
  Typography,
} from "@mui/material";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";

import about1 from "../assets/images/aboutus/about-1.jpg";
import about2 from "../assets/images/aboutus/about-2.jpg";
import about3 from "../assets/images/aboutus/about-3.jpg";
import about4 from "../assets/images/aboutus/about-4.jpg";
import colors from "../theme/colors";

function AboutUs() {
  return (

    <Box component="section" sx={{ py: { xs: 7, md: 10 }, scrollMarginTop: "88px" }} id="about">
    <Container maxWidth="lg">
      <Grid container spacing={{ xs: 4, md: 7 }} sx={{ alignItems: "center" }}>

        {/* Left Side Images */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Grid container spacing={2}>
            <Grid size={6}>
              <Box
                component="img"
                src={about1}
                alt="About 1"
                sx={{
                  width: "100%",
                  aspectRatio: "1 / 1",
                  objectFit: "cover",
                  borderRadius: 4,
                }}
              />
            </Grid>

            <Grid size={6}>
              <Box
                component="img"
                src={about2}
                alt="About 2"
                sx={{
                  width: "85%",
                  mt: 6,
                  aspectRatio: "1 / 1",
                  objectFit: "cover",
                  borderRadius: 4,
                }}
              />
            </Grid>

            <Grid size={6}>
              <Box
                component="img"
                src={about3}
                alt="About 3"
                sx={{
                  width: "85%",
                  ml: "auto",
                  display: "block",
                  aspectRatio: "1 / 1",
                  objectFit: "cover",
                  borderRadius: 4,
                }}
              />
            </Grid>

            <Grid size={6}>
              <Box
                component="img"
                src={about4}
                alt="About 4"
                sx={{
                  width: "100%",
                  aspectRatio: "1 / 1",
                  objectFit: "cover",
                  borderRadius: 4,
                }}
              />
            </Grid>
          </Grid>
        </Grid>

        {/* Right Side Content */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Typography variant="overline" display="block" color="primary" fontWeight={700} letterSpacing=".14em">
            About SkillScouter
          </Typography>
          <Typography
            variant="h3"
            gutterBottom
          >
            We Help You Find the Best Job and the Right Talent
          </Typography>

          <Typography
            variant="body1"
            color="text.secondary"
            sx={{ mb: 4, lineHeight: 1.85, maxWidth: 560 }}
          >
            SkillScouter connects talented professionals with top companies.
            Whether you're searching for your dream job or looking to hire the
            best candidates, our platform makes recruitment faster, easier, and
            more effective.
          </Typography>

          {[
            "Thousands of verified job opportunities",
            "Connect with top companies",
            "Quick and easy application process",
          ].map((item, index) => (
            <Box
              key={index}
              sx={{ display: "flex", alignItems: "center", mb: 2, color: "text.primary" }}
            >
              <CheckCircleIcon
                sx={{
                  color: colors.primary,
                  mr: 2,
                }}
              />

              <Typography>{item}</Typography>
            </Box>
          ))}
        </Grid>

      </Grid>
    </Container>
    </Box>

  );
}

export default AboutUs;