import React from "react";
import { Box, Typography, Button, Container } from "@mui/material";

const Home = () => {
     const handleMahaStudyRedirect = () => {
    window.location.href = "http://localhost:5175/MahaTestSeries/#/";
  };
  return (
    <Box
      sx={{
        minHeight: "70vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #dbeafe, #f8f9fb)",
        textAlign: "center",
      }}
    >
      <Container maxWidth="md">
        
        <Typography
          variant="h2"
          sx={{
            fontWeight: 700,
            color: "#2F6FA5",
            mb: 2,
            fontSize: "3rem",
          }}
        >
          Maharashtra’s Smart Study Portal
        </Typography>

        <Typography
          variant="h6"
          sx={{
            color: "#2F6FA5",
            mb: 4,
          }}
        >
          EPaper • Test Series • Job Alerts • Champion Series
        </Typography>

        <Box sx={{ display: "flex", justifyContent: "center", gap: 3 }}>
          <Button
            variant="contained"
            sx={{
              px: 4,
              py: 1.2,
              backgroundColor: "#2F6FA5",
              "&:hover": { backgroundColor: "#1e3a8a" },
            }}
          >
            EXPLORE COURSES
          </Button>

          <Button onClick={handleMahaStudyRedirect}
            variant="outlined"
            sx={{
              px: 4,
              py: 1.2,
              borderColor: "#2F6FA5",
              color: "#2F6FA5",
            }}
          >
            START MAHATEST
          </Button>
        </Box>
      </Container>
    </Box>
  );
};

export default Home;