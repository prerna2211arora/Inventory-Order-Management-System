import { AppBar, Toolbar, Typography } from "@mui/material";

const Header = () => {
  return (
    <AppBar
      position="static"
      color="inherit"
      elevation={1}
    >
      <Toolbar>
        <Typography variant="h6">
          Inventory & Order Management
        </Typography>
      </Toolbar>
    </AppBar>
  );
};

export default Header;