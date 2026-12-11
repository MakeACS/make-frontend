import { ListItemIcon, ListItemText, Menu, MenuItem } from "@mui/material";
import LogoutIcon from '@mui/icons-material/Logout';

interface UserMenuProps {
  anchorEl: HTMLElement | null
  handleClose: () => void
}

export default function UserMenu(props: UserMenuProps) {

  const originURL = import.meta.env.VITE_ORIGIN_URL;

  return (
    <Menu
      anchorEl={props.anchorEl}
      open={Boolean(props.anchorEl)}
      onClose={props.handleClose}
    >
      <MenuItem
        onClick={() => window.location.assign(`${originURL}/logout`)}
      >
        <ListItemIcon>
          <LogoutIcon />
        </ListItemIcon>
        <ListItemText>
          Logout
        </ListItemText>
      </MenuItem>
    </Menu>
  );
}