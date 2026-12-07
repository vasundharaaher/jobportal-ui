import { useState } from "react";
import { Link } from "react-router-dom";
import { Button, Menu, MenuItem } from "@mui/material";

export default function CompanyJobMenu() {
  const [anchorEl, setAnchorEl] = useState(null);
  const isOpen = Boolean(anchorEl);

  const closeMenu = () => setAnchorEl(null);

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
        <MenuItem component={Link} to="/dashboard" onClick={closeMenu}>
          Dashboard
        </MenuItem>
        <MenuItem component={Link} to="/dashboard/post-job" onClick={closeMenu}>
          Post Job
        </MenuItem>
        <MenuItem component={Link} to="/dashboard/applications" onClick={closeMenu}>
          Applicants
        </MenuItem>
        <MenuItem component={Link} to="/dashboard/manage-jobs" onClick={closeMenu}>
          Posted Jobs
        </MenuItem>
      </Menu>
    </>
  );
}