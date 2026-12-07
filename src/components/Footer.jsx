import { Box, Container, Typography } from "@mui/material";
import colors from "../theme/colors";

function Footer() {
    return (
        <Box
            sx={{
                mt: 8,
                py: 4,
                background: colors.darkSurface,
                color: colors.white,
            }}
        >
            <Container>

                <Typography variant="h6">
                    Contact
                </Typography>

                <Typography>
                    Developer: vasundharaaher55@gmail.com
                </Typography>

                <Typography
                    align="center"
                    sx={{ mt: 4 }}
                >
                    © SkillScouter. All Rights Reserved.
                </Typography>

            </Container>
        </Box>
    );
}

export default Footer;