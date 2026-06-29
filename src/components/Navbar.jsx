import { useState } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  Button,
  IconButton,
  Badge,
  InputBase,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Divider,
} from "@mui/material";

import MenuIcon from "@mui/icons-material/Menu";
import SearchIcon from "@mui/icons-material/Search";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import AccountCircleOutlinedIcon from "@mui/icons-material/AccountCircleOutlined";

import { Link, NavLink } from "react-router-dom";

const navLinks = [
  {
    label: "Home",
    path: "/",
  },
  {
    label: "Products",
    path: "/products",
  },
];

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const toggleDrawer = () => {
    setMobileOpen(!mobileOpen);
  };

  return (
    <>
      <AppBar
        position="sticky"
        elevation={0}
        sx={{
          bgcolor: "#fff",
          borderBottom: "1px solid #e2e8f0",
          color: "#0f172a",
        }}
      >
        <Toolbar
          sx={{
            minHeight: "80px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          {/* Logo */}
          <Typography
            component={Link}
            to="/"
            variant="h5"
            sx={{
              textDecoration: "none",
              color: "#0f172a",
              fontWeight: 700,
              letterSpacing: 1,
            }}
          >
            ShopHub
          </Typography>

          {/* Desktop Navigation */}
          <Box
            sx={{
              ml: 5,
              display: {
                xs: "none",
                md: "flex",
              },
              gap: 1,
            }}
          >
            {navLinks.map((link) => (
              <Button
                key={link.path}
                component={NavLink}
                to={link.path}
                sx={{
                  color: "#334155",
                  fontWeight: 600,
                  px: 2,

                  "&.active": {
                    color: "#f59e0b",
                  },
                }}
              >
                {link.label}
              </Button>
            ))}
          </Box>

          {/* Search */}
          <Box
            sx={{
              ml: "auto",
              mr: 3,
              display: {
                xs: "none",
                md: "flex",
              },
              alignItems: "center",
              bgcolor: "#f8fafc",
              border: "1px solid #e2e8f0",
              px: 2,
              py: 0.5,
              borderRadius: "12px",
              width: 350,
            }}
          >
            <SearchIcon
              sx={{
                color: "#64748b",
              }}
            />

            <InputBase
              placeholder="Search products..."
              sx={{
                ml: 1,
                flex: 1,
              }}
            />
          </Box>

          {/* Icons */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1,
            }}
          >
            <IconButton>
              <FavoriteBorderIcon />
            </IconButton>

            <IconButton>
              <Badge badgeContent={3} color="error">
                <ShoppingCartOutlinedIcon />
              </Badge>
            </IconButton>

            <IconButton>
              <AccountCircleOutlinedIcon />
            </IconButton>

            {/* Mobile Menu */}
            <IconButton
              onClick={toggleDrawer}
              sx={{
                display: {
                  xs: "flex",
                  md: "none",
                },
                mr: 1,
              }}
            >
              <MenuIcon />
            </IconButton>
          </Box>
        </Toolbar>
      </AppBar>

      {/* Mobile Drawer */}
      <Drawer anchor="left" open={mobileOpen} onClose={toggleDrawer}>
        <Box
          sx={{
            width: 260,
          }}
        >
          <Box p={3}>
            <Typography variant="h5" fontWeight="bold">
              ShopHub
            </Typography>
          </Box>

          <Divider />

          <List>
            {navLinks.map((item) => (
              <ListItem key={item.path} disablePadding>
                <ListItemButton
                  component={Link}
                  to={item.path}
                  onClick={toggleDrawer}
                >
                  <ListItemText primary={item.label} />
                </ListItemButton>
              </ListItem>
            ))}
          </List>
        </Box>
      </Drawer>
    </>
  );
};

export default Navbar;
