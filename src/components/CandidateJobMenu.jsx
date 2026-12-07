import { useState } from "react";
import { Link } from "react-router-dom";
import { Button, Menu, MenuItem } from "@mui/material";

export default function CandidateJobMenu() {
    const [anchorEl, setAnchorEl] = useState(null);
    const isOpen = Boolean(anchorEl);

    const closeMenu = () => setAnchorEl(null)

    return (
        <>
            <Button
                color="inherit"
                onClick={(event) => setAnchorEl(event.currentTarget)}
                aria-haspopup="true"
                aria-expanded={isOpen ? "true" : undefined}
            >
                Jobs
            </Button>
            <Menu anchorEl={anchorEl} open={isOpen} onClose={closeMenu}>
                <MenuItem
                    component={Link}
                    to="/candidate/jobs"
                    onClick={closeMenu}
                >
                    Browse Jobs
                </MenuItem>
                 <MenuItem
                    component={Link}
                    to="/candidate/applied-jobs"
                    onClick={closeMenu}
                >
                    Applied Jobs
                </MenuItem>
                <MenuItem
                    component={Link}
                    to="/candidate/saved-jobs"
                    onClick={closeMenu}
                >
                    Saved Jobs
                </MenuItem>
            </Menu>
        </>
    )

}