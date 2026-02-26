import React from "react";
import {
  Box,
  Container,
  Grid,
  Typography,
  IconButton,
  Button,
} from "@mui/material";
import { Link } from "react-router-dom";

import InstagramIcon from "@mui/icons-material/Instagram";
import FacebookIcon from "@mui/icons-material/Facebook";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import YouTubeIcon from "@mui/icons-material/YouTube";

const linkStyle = {
  textDecoration: "none",
  color: "#ffffff",
  display: "block",
  marginBottom: "8px",
  fontSize: "15px",
  opacity: 0.9,
};

const Footer = () => {
  return (
    <Box
      sx={{
        background: "linear-gradient(135deg, #1e3a8a, #2563eb)",
        color: "#fff",
        pt:4,
        pb: 4,
      }}
    >
      <Container maxWidth="lg">
        <Grid container columnSpacing={24} rowSpacing={4}>
          
          {/* Direct Access */}
          <Grid item xs={12} md={3}>
            <Typography
              variant="h6"
              sx={{ color: "#FFD700", fontWeight: 600, mb: 2 ,pb:2}}
            >
              Direct Access
            </Typography>

            <Link to="/" style={linkStyle}>Home</Link>
            <Link to="/about" style={linkStyle}>About Us</Link>
            <Link to="/contact" style={linkStyle}>Contact</Link>
          </Grid>

          {/* Policies */}
          <Grid item xs={12} md={3}>
            <Typography
              variant="h6"
              sx={{ color: "#FFD700", fontWeight: 600, mb: 2 }}
            >
              Policies
            </Typography>

            <Link to="/terms" style={linkStyle}>Terms Of Use</Link>
            <Link to="/privacy" style={linkStyle}>Privacy Policy</Link>
            <Link to="/shipping" style={linkStyle}>Shipping</Link>
            <Link to="/refund" style={linkStyle}>Refund</Link>
           
          </Grid>

          {/* Help */}
          <Grid item xs={12} md={3}>
            <Typography
              variant="h6"
              sx={{ color: "#FFD700", fontWeight: 600, mb: 2 }}
            >
              Help
            </Typography>

            <Link to="/contact" style={linkStyle}>Contact Us</Link>
          </Grid>

          {/* Contact Column (Exact Style Like Image) */}
          <Grid item xs={12} md={3}>
            <Typography
              variant="h6"
              sx={{ color: "#FFD700", fontWeight: 600, mb: 2 }}
            >
              Contact
            </Typography>

            <Typography sx={{ fontSize: 14, mb: 1 }}>
              Contact : 9028596157
            </Typography>

            <Typography sx={{ fontSize: 14, mb: 1 }}>
              Email : vartmanirnay@gmail.com
            </Typography>

            <Typography sx={{ fontSize: 14 }}>
              
            </Typography>
          </Grid>
        </Grid>

        {/* Social Icons + App Button */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: 2,
            mt: 0,
          }}
        >
          <IconButton sx={{ color: "#fff" }}>
            <InstagramIcon />
          </IconButton>
          <IconButton sx={{ color: "#fff" }}>
            <FacebookIcon />
          </IconButton>
          <IconButton sx={{ color: "#fff" }}>
            <WhatsAppIcon />
          </IconButton>
          <IconButton sx={{ color: "#fff" }}>
            <YouTubeIcon />
          </IconButton>

          <Button
            variant="outlined"
            sx={{
              borderColor: "#fff",
              color: "#fff",
              borderRadius: 20,
              px: 3,
              ml: 2,
              "&:hover": {
                backgroundColor: "rgba(255,255,255,0.1)",
              },
            }}
          >
            APP
          </Button>
        </Box>

        {/* Bottom Credit Line */}
        <Typography
          align="center"
          sx={{ mt: 1, fontSize: 14, opacity: 0.85 }}
        >
          Software Created By ▲ PJSOFTECH Pvt. Ltd. © All Rights Reserved
        </Typography>
      </Container>

      {/* Floating WhatsApp Button */}
      <IconButton
        sx={{
          position: "fixed",
          bottom: 20,
          right: 20,
          backgroundColor: "#25D366",
          color: "#fff",
          "&:hover": { backgroundColor: "#1ebe5d" },
        }}
      >
        <WhatsAppIcon />
      </IconButton>
    </Box>
  );
};

export default Footer;