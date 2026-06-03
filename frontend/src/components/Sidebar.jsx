import { Box, List, ListItemButton, ListItemText } from "@mui/material";
import { Link, useLocation } from "react-router-dom";

const menuItems = [
  { label: "Dashboard", path: "/" },
  { label: "Products", path: "/products" },
  { label: "Customers", path: "/customers" },
  { label: "Orders", path: "/orders" },
];

const Sidebar = () => {
  const location = useLocation();

  return (
    <Box
      sx={{
        width: 240,
        height: "100vh",
        borderRight: "1px solid #ddd",
        bgcolor: "#fff",
      }}
    >
      <Box
        sx={{
          p: 2,
          fontWeight: "bold",
          fontSize: "20px",
        }}
      >
        Inventory System
      </Box>

      <List>
        {menuItems.map((item) => (
          <ListItemButton
            key={item.path}
            component={Link}
            to={item.path}
            selected={location.pathname === item.path}
          >
            <ListItemText primary={item.label} />
          </ListItemButton>
        ))}
      </List>
    </Box>
  );
};

export default Sidebar;