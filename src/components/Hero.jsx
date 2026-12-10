import { Box, Button, Container, Stack, Typography } from "@mui/material";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

import hero1 from "../assets/images/carousel-1.jpg";
import hero2 from "../assets/images/carousel-2.jpg";
import colors from "../theme/colors";

const slides = [
  {
    image: hero1,
    title: "Find The Perfect Job That You Deserve",
    description:
      "Discover thousands of opportunities from top companies and start your career journey today.",
  },
  {
    image: hero2,
    title: "Find The Best Startup Job That Fits You",
    description:
      "Explore exciting startup opportunities and grow your career with innovative companies.",
  },
];

function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <Box
    
      component="section"
      sx={{
        minHeight: { xs: 520, md: 620 },
        height: { xs: "72vh", md: "78vh" },
        maxHeight: 780,
        backgroundImage: `linear-gradient(${colors.heroOverlay}, ${colors.heroOverlay}), url(${slides[currentSlide].image})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        display: "flex",
        alignItems: "center",
        position: "relative",
        transition: "background-image .8s ease-in-out",
      }}
    >
      <Container maxWidth="lg" sx={{ py: { xs: 8, md: 10 } }}>
        <Box sx={{ maxWidth: 720 }}>
          <Typography
            component="p"
            sx={{
              color: "#BFDBFE",
              textTransform: "uppercase",
              letterSpacing: ".16em",
              fontSize: 13,
              fontWeight: 700,
              mb: 2,
            }}
          >
            Your next opportunity starts here
          </Typography>
          <Typography
            variant="h1"
            sx={{
              color: colors.white,
              fontSize: { xs: "2.7rem", sm: "3.5rem", md: "4.25rem" },
              lineHeight: 1.08,
              mb: 2.5,
            }}
          >
            {slides[currentSlide].title}
          </Typography>

          <Typography
            variant="h6"
            sx={{
              color: "rgba(255,255,255,.82)",
              mb: 4,
              maxWidth: 600,
              lineHeight: 1.75,
              fontWeight: 400,
            }}
          >
            {slides[currentSlide].description}
          </Typography>

          <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5}>
            <Button component={Link} to="/joblist" variant="contained" size="large" sx={{ px: 3.5, py: 1.25 }}>
              Explore open jobs
            </Button>
            <Button component={Link} to="/#about" variant="outlined" size="large" sx={{ px: 3.5, py: 1.25, color: colors.white, borderColor: "rgba(255,255,255,.55)", "&:hover": { borderColor: colors.white, bgcolor: "rgba(255,255,255,.08)" } }}>
              Learn about us
            </Button>
          </Stack>
        </Box>
      </Container>
    </Box>
  );
}

export default Hero;