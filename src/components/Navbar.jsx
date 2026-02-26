import React from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
} from "@mui/material";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import HomeIcon from "@mui/icons-material/Home";

const Navbar = () => {
    const handleMahaStudyRedirect = () => {
    window.location.href = "http://localhost:5175/MahaTestSeries/#/";
  };
  return (
    <AppBar
      position="fixed"
      elevation={1}
      sx={{
        backgroundColor: "#2F6FA5",
        px: 4,
      }}
    >
      <Toolbar sx={{ justifyContent: "space-between" }}>
        
        {/* LEFT SIDE */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 4 }}>
          <Typography
            variant="h6"
            sx={{
              fontWeight: 700,
              letterSpacing: 1,
            }}
          >
            MAHASTUDY
          </Typography>

          {/* Menu beside logo */}
          <Box sx={{ display: "flex", gap: 2 }}>
            <Button
              startIcon={<HomeIcon />}
              sx={{
                backgroundColor: "#1aadc1",
                color: "#fff",
                px: 2,
                "&:hover": { backgroundColor: "#0c5746" },
              }}
              variant="contained"
            >
              HOME
            </Button>

            <Button  onClick={handleMahaStudyRedirect}
              sx={{
                color: "#fff",
                border: "1px solid rgba(255,255,255,0.3)",
                px: 2,
              }}
              variant="outlined"
            >
              MAHATEST
            </Button>
          </Box>
        </Box>

        {/* RIGHT SIDE */}
        <Box sx={{ display: "flex", gap: 2 }}>
          <Button
            startIcon={<ShoppingCartIcon />}
            sx={{
              color: "#fff",
              border: "1px solid rgba(255,255,255,0.3)",
            }}
            variant="outlined"
          >
            PURCHASE
          </Button>

          <Button
            sx={{
              backgroundColor: "#F5F5F5",
              color: "#000",
            }}
            variant="contained"
          >
            SIGNUP
          </Button>

          <Button
            sx={{
              backgroundColor: "#F5F5F5",
              color: "#000",
            }}
            variant="contained"
          >
            LOGIN
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;