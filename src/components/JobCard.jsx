import { Avatar, Box, Card, CardContent, Grid, Stack, Typography } from "@mui/material";
import { Link } from "react-router-dom";
import {
  AccessTime,
  Business,
  LocationOn,
} from "@mui/icons-material";
import colors from "../theme/colors";
import { getMediaUrl } from "../services/authSession";

function JobCard({
  job,
  actions,
  status,
  deadline,
  titleVariant = "h6",
  showDetailsLink = false,
}) {
  const details = [
    { key: "location", icon: <LocationOn color="primary" fontSize="small" /> },
    { key: "job_type", icon: <AccessTime color="primary" fontSize="small" /> },
    { key: "companyname", icon: <Business color="primary" fontSize="small" /> },
    { key: "salarypackage" },
  ].filter(({ key }) => job[key]);

  return (
    <Card
      sx={{
        mb: 2,
        transition: "transform 180ms ease, box-shadow 180ms ease, border-color 180ms ease",
        minHeight: 136,
        overflow: "visible",
        "&:hover": {
          boxShadow: "0 16px 36px rgba(15, 23, 42, 0.1)",
          borderColor: "#BFDBFE",
          transform: "translateY(-3px)",
        },
      }}
    >
      <CardContent sx={{ p: { xs: 2, sm: 3 }, "&:last-child": { pb: { xs: 2, sm: 3 } } }}>
        <Grid container spacing={{ xs: 2, md: 3 }} alignItems="center">
          <Grid size={{ xs: 12, md: 8 }}>
            <Stack direction="row" spacing={{ xs: 2, sm: 3 }} alignItems="center">
              <Avatar
                src={job.company_logo ? getMediaUrl(job.company_logo) : undefined}
                alt={job.companyname ? `${job.companyname} logo` : "Company logo"}
                sx={{
                  width: { xs: 60, sm: 72 },
                  height: { xs: 60, sm: 72 },
                  flexShrink: 0,
                  display: "grid",
                  placeItems: "center",
                  borderRadius: 3,
                  border: `1px solid ${colors.border}`,
                  color: colors.primary,
                  bgcolor: colors.primaryTint,
                  fontSize: 26,
                  fontWeight: "bold",
                }}
              >
                {(job.companyname || "J").charAt(0).toUpperCase()}
              </Avatar>

              <Box sx={{ minWidth: 0, flex: 1 }}>
                {showDetailsLink ? (
                  <Typography
                    component={Link}
                    to={`/jobs/${job.id}`}
                    variant={titleVariant}
                    fontWeight="bold"
                    sx={{
                      display: "inline-block",
                      color: "text.primary",
                      textDecoration: "none",
                      overflowWrap: "anywhere",
                      mb: 0.5,
                      "&:hover": { color: "primary.main", textDecoration: "underline" },
                    }}
                  >
                    {job.jobname || "Job"}
                  </Typography>
                ) : (
                  <Typography
                    variant={titleVariant}
                    fontWeight="bold"
                    sx={{ overflowWrap: "anywhere", mb: 0.5 }}
                  >
                    {job.jobname || "Job"}
                  </Typography>
                )}
                {details.length > 0 && (
                  <Box
                    sx={{
                      display: "grid",
                      gridTemplateColumns: {
                        xs: "repeat(2, minmax(0, 1fr))",
                        sm: "repeat(2, max-content)",
                        lg: "repeat(4, max-content)",
                      },
                      columnGap: { xs: 1.25, sm: 2.5 },
                      rowGap: 1,
                      mt: 1.5,
                    }}
                  >
                    {details.map(({ key, icon }) => (
                      <Stack
                        key={key}
                        direction="row"
                        alignItems="center"
                        sx={{
                          gap: 0.75,
                          minWidth: 0,
                          overflow: "hidden",
                        }}
                      >
                        <Box
                          sx={{
                            width: 18,
                            flexShrink: 0,
                            display: "flex",
                            justifyContent: "center",
                          }}
                        >
                          {icon}
                        </Box>
                        <Typography
                          variant="body2"
                          noWrap
                          sx={{ minWidth: 0 }}
                        >
                          {job[key]}
                        </Typography>
                      </Stack>
                    ))}
                  </Box>
                )}
              </Box>
            </Stack>
          </Grid>

          <Grid
            size={{ xs: 12, md: 4 }}
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: { xs: "stretch", md: "flex-end" },
              justifyContent: "center",
              textAlign: { xs: "left", md: "right" },
            }}
          >
            {actions && (
              <Stack
                direction="row"
                flexWrap="wrap"
                sx={{ gap: 1.5 }}
                justifyContent={{ xs: "flex-start", md: "flex-end" }}
                alignItems="center"
                mb={status || deadline ? 1.5 : 0}
              >
                {actions}
              </Stack>
            )}
            {status && (
              <Typography variant="body2" color="text.secondary">
                Status: {status}
              </Typography>
            )}
            {deadline && (
              <Typography variant="body2" color="text.secondary">
                Deadline: {deadline}
              </Typography>
            )}
          </Grid>
        </Grid>
      </CardContent>
    </Card>
  );
}

export default JobCard;
