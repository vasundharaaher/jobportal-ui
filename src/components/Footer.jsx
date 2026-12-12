import { Box, Container, Typography } from "@mui/material";
import colors from "../theme/colors";

function Footer() {
    return (
        <Box
            sx={{
                mt: 8,
                py: { xs: 4, md: 5 },
                background: colors.darkSurfaceGradient,
                color: colors.white,
            }}
        >
            <Container maxWidth="lg">
                <Box sx={{ display: "flex", flexDirection: { xs: "column", sm: "row" }, justifyContent: "space-between", gap: 2, alignItems: { sm: "center" } }}>
                    <Box>
                        <Typography variant="h6" sx={{ fontWeight: 750, mb: 0.5 }}>
                            SkillScouter
                        </Typography>
                        <Typography variant="body2" sx={{ color: "rgba(255,255,255,.72)" }}>
                            Helping good people find great work.
                        </Typography>
                    </Box>
                    <Typography variant="body2" sx={{ color: "rgba(255,255,255,.78)" }}>
                        Contact: vasundharaaher55@gmail.com
                    </Typography>
                </Box>
                <Typography align="center" variant="body2" sx={{ mt: 4, pt: 2.5, borderTop: "1px solid rgba(255,255,255,.18)", color: "rgba(255,255,255,.7)" }}>
                    © SkillScouter. All Rights Reserved.
                </Typography>
            </Container>
        </Box>
    );
}

export default Footer;