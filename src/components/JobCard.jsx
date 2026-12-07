import { Box, Card, CardContent, Grid, Stack, Typography } from "@mui/material";
import {
  AccessTime,
  Business,
  LocationOn,
} from "@mui/icons-material";
import colors from "../theme/colors";

function JobCard({
  job,
  actions,
  status,
  deadline,
  titleVariant = "h6",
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
        mb: 3,
        borderRadius: 3,
        transition: ".3s",
        minHeight: 136,
        "&:hover": {
          boxShadow: 8,
          transform: "translateY(-4px)",
        },
      }}
    >
      <CardContent sx={{ p: { xs: 2, sm: 3 }, "&:last-child": { pb: { xs: 2, sm: 3 } } }}>
        <Grid container spacing={{ xs: 2, md: 3 }} alignItems="center">
          <Grid size={{ xs: 12, md: 8 }}>
            <Stack direction="row" spacing={{ xs: 2, sm: 3 }} alignItems="center">
              {job.logo ? (
                <Box
                  component="img"
                  src={job.logo}
                  alt={job.companyname || "Company logo"}
                  sx={{
                    width: 80,
                    height: 80,
                    flexShrink: 0,
                    borderRadius: 2,
                    objectFit: "cover",
                    border: `1px solid ${colors.border}`,
                  }}
                />
              ) : (
                <Box
                  aria-hidden="true"
                  sx={{
                    width: 80,
                    height: 80,
                    flexShrink: 0,
                    display: "grid",
                    placeItems: "center",
                    borderRadius: 2,
                    border: `1px solid ${colors.border}`,
                    color: colors.primary,
                    fontSize: 24,
                    fontWeight: "bold",
                  }}
                >
                  {(job.companyname || "J").charAt(0).toUpperCase()}
                </Box>
              )}

              <Box sx={{ minWidth: 0, flex: 1 }}>
                <Typography
                  variant={titleVariant}
                  fontWeight="bold"
                  sx={{ overflowWrap: "anywhere" }}
                >
                  {job.jobname || "Job"}
                </Typography>
                {details.length > 0 && (
                  <Box
                    sx={{
                      display: "grid",
                      gridTemplateColumns: {
                        xs: "repeat(2, minmax(0, 1fr))",
                        sm: "repeat(2, max-content)",
                        lg: "repeat(4, max-content)",
                      },
                      columnGap: { xs: 2, sm: 2.5 },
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
