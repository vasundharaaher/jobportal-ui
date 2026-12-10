import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
    AppBar,
    Toolbar,
    Typography,
    Button,
    Box,
    Divider,
    IconButton,
    ListItemIcon,
    ListItemText,
    Menu,
    MenuItem,
} from "@mui/material";
import {
    AccountCircleOutlined,
    LogoutOutlined,
    BusinessCenterOutlined,
} from "@mui/icons-material";
import {
    clearAuthSession,
    getStoredAccessToken,
    getStoredUser,
    normalizeRole,
} from "../services/authSession";
import colors from "../theme/colors";
import CandidateJobMenu from "./CandidateJobMenu";
import CompanyJobMenu from "./CompanyJobMenu";

// Helper to decode JWT payload without any library
function parseJwt(token) {
    try {
        const base64Payload = token.split(".")[1];
        const payload = atob(base64Payload.replace(/-/g, "+").replace(/_/g, "/"));
        return JSON.parse(payload);
    } catch {
        return null;
    }
}

function Header() {
    const navigate = useNavigate();
    const location = useLocation();
    const [anchorEl, setAnchorEl] = useState(null);

    useEffect(() => {
        if (location.pathname === "/" && location.hash === "#about") {
            document.getElementById("about")?.scrollIntoView({
                behavior: "smooth",
                block: "start",
            });
        }
    }, [location.hash, location.pathname]);
   
    const token = getStoredAccessToken();
    const tokenUser = token ? parseJwt(token) : null;
    const user = getStoredUser() || tokenUser;
    const role = normalizeRole(user?.role || tokenUser?.role);
    const isCompany = role === "company";
    const isCandidate = role === "candidate";

    const isLoggedIn = Boolean(token);
    const accountName = user?.firstname
        ? `${user.firstname} ${user.lastname}`
        : "My account";

    const handleMenuOpen = (event) => setAnchorEl(event.currentTarget);
    const handleMenuClose = () => setAnchorEl(null);
    
   

    const handleLogout = () => {
        handleMenuClose();
        clearAuthSession();

        navigate("/signin");
    };

    return (
        <AppBar
            position="sticky"
            elevation={0}
            sx={{
                backgroundColor: colors.white,
                color: colors.black,
            }}
        >
            <Toolbar sx={{ minHeight: { xs: 64, md: 72 }, px: { xs: 2, md: 4 }, maxWidth: 1280, width: "100%", mx: "auto" }}>
                <Box
                    component={Link}
                    to="/"
                    aria-label="SkillScouter home"
                    sx={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 1,
                        mr: "auto",
                        color: colors.darkSurface,
                        textDecoration: "none",
                        fontSize: { xs: "1.1rem", sm: "1.25rem" },
                        fontWeight: 750,
                        letterSpacing: "-0.04em",
                    }}
                >
                    <BusinessCenterOutlined sx={{ color: colors.primary }} />
                    SkillScouter
                </Box>

                <Box sx={{ display: "flex", alignItems: "center", gap: { xs: 0, sm: 0.5 } }}>

                    <Button component={Link} to="/" color="inherit" sx={{ display: { xs: "none", sm: "inline-flex" } }}>
                        Home
                    </Button>

                    <Button component={Link} to="/#about" color="inherit" sx={{ display: { xs: "none", md: "inline-flex" } }}>
                        About
                    </Button>
{/* 
                    <Button
                        component={Link}
                        to={isCandidate ? "/candidate/jobs" : "/joblist"}
                        color="inherit"
                    >
                        Jobs
                    </Button> */}

                    <Button component={Link} to="/contactus" color="inherit" sx={{ display: { xs: "none", md: "inline-flex" } }}>
                        Contact
                    </Button>

                    {isLoggedIn && isCompany && (
                        <CompanyJobMenu/>
                    )}

                    {isLoggedIn && isCandidate && (
                        <CandidateJobMenu/>
                    )}

                    {isLoggedIn ? (
                        <>
                            <IconButton
                                onClick={handleMenuOpen}
                                aria-label="Open account menu"
                                aria-haspopup="true"
                                aria-expanded={anchorEl ? "true" : undefined}
                                title={accountName}
                                color="primary"
                                size="large"
                            >
                                <AccountCircleOutlined />
                            </IconButton>
                            <Menu
                                anchorEl={anchorEl}
                                open={Boolean(anchorEl)}
                                onClose={handleMenuClose}
                                anchorOrigin={{
                                    vertical: "bottom",
                                    horizontal: "right",
                                }}
                                transformOrigin={{
                                    vertical: "top",
                                    horizontal: "right",
                                }}
                                PaperProps={{
                                    sx: {
                                        mt: 1,
                                        minWidth: 220,
                                        border: `1px solid ${colors.border}`,
                                        borderRadius: 2,
                                        boxShadow: "0 8px 24px rgba(17, 24, 39, 0.14)",
                                        overflow: "hidden",
                                    },
                                }}
                            >
                                <Box sx={{ px: 2, py: 1.5, maxWidth: 280 }}>
                                    <Typography variant="subtitle2" fontWeight={700} noWrap>
                                        {accountName}
                                    </Typography>
                                    {user?.email && (
                                        <Typography
                                            variant="body2"
                                            color="text.secondary"
                                            noWrap
                                        >
                                            {user.email}
                                        </Typography>
                                    )}
                                </Box>
                                <Divider />
                                <MenuItem
                                    component={Link}
                                    to="/profile"
                                    onClick={handleMenuClose}
                                    sx={{ py: 1.25 }}
                                >
                                    <ListItemIcon>
                                        <AccountCircleOutlined fontSize="small" />
                                    </ListItemIcon>
                                    <ListItemText>Profile</ListItemText>
                                </MenuItem>
                                <MenuItem onClick={handleLogout} sx={{ py: 1.25 }}>
                                    <ListItemIcon>
                                        <LogoutOutlined fontSize="small" />
                                    </ListItemIcon>
                                    <ListItemText>Logout</ListItemText>
                                </MenuItem>
                            </Menu>
                        </>
                    ) : (
                        <Button component={Link} to="/signin" variant="contained" size="small">
                            Login
                        </Button>
                    )}

                </Box>

            </Toolbar>
        </AppBar>
    );
}

export default Header;