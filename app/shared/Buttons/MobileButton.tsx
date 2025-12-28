import * as React from "react";
import Button from "@mui/material/Button";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import Fade from "@mui/material/Fade";
import { MenuIcon } from "lucide-react";

export default function MobileButton() {
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);

  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };

  return (
    <div>
      <Button
        id="fade-button"
        aria-controls={open ? "fade-menu" : undefined}
        aria-haspopup="true"
        aria-expanded={open ? "true" : undefined}
        onClick={handleClick}
      >
        <MenuIcon size={20} />
      </Button>

      <Menu
        id="fade-menu"
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        slots={{ transition: Fade }}
        slotProps={{
          list: {
            "aria-labelledby": "fade-button",
            sx: {
              padding: 0, // remove padding from the <ul> wrapper
            },
          },
        }}
      >
        <MenuItem onClick={handleClose} sx={{ padding: 0 }}>
          Profile
        </MenuItem>
        <MenuItem onClick={handleClose} sx={{ padding: 0 }}>
          My account
        </MenuItem>
        <MenuItem onClick={handleClose} sx={{ padding: 0 }}>
          Logout
        </MenuItem>
      </Menu>
    </div>
  );
}
