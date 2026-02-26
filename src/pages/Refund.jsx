import React from "react";
import {
  Box,
  Typography,
  Container,
  Paper,
  Grid,
  Button,
  Divider,
} from "@mui/material";
import AssignmentReturnIcon from "@mui/icons-material/AssignmentReturn";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import VerifiedUserIcon from "@mui/icons-material/VerifiedUser";
import SupportAgentIcon from "@mui/icons-material/SupportAgent";
import ContactSupportIcon from "@mui/icons-material/ContactSupport";

const cardStyle = {
  p: 4,
  borderRadius: 4,
  height: "100%",
  display: "flex",
  flexDirection: "column",
  justifyContent: "flex-start",
  backdropFilter: "blur(14px)",
  background: "rgba(255,255,255,0.6)",
  border: "1px solid rgba(255,255,255,0.4)",
  boxShadow: "0 10px 35px rgba(0,0,0,0.08)",
  transition: "all 0.35s ease",
  "&:hover": {
    transform: "translateY(-10px)",
    boxShadow: "0 20px 50px rgba(0,0,0,0.18)",
  },
};

const Refund = () => {
  return (
    <Box
      sx={{
        background:
          "linear-gradient(135deg, #eef2f7 0%, #d9e4f5 100%)",
        minHeight: "100vh",
        py: 10,
      }}
    >
      <Container maxWidth="lg">

        {/* HERO SECTION */}
        <Paper
          elevation={0}
          sx={{
            p: 6,
            textAlign: "center",
            borderRadius: 4,
            background: "linear-gradient(135deg, #2F6FA5, #0F6A55)",
            color: "#fff",
            mb: 5,
            boxShadow: "0 15px 40px rgba(0,0,0,0.2)",
          }}
        >
          <AssignmentReturnIcon sx={{ fontSize: 55, mb: 2 }} />
          <Typography variant="h4" fontWeight={700} gutterBottom>
            Refund & Cancellation Policy
          </Typography>
          <Typography variant="body1">
            We value transparency and fairness. Please review our refund
            guidelines below before making a purchase.
          </Typography>
        </Paper>

        {/* 3 MODERN CARDS */}
        <Grid
          container
          spacing={5}
          alignItems="stretch"
          justifyContent="center"
        >
          {/* Refund Eligibility */}
          <Grid item xs={12} md={4}>
            <Paper sx={cardStyle}>
              <VerifiedUserIcon
                sx={{ fontSize: 45, color: "#2F6FA5", mb: 3 }}
              />
              <Typography variant="h6" fontWeight={600} gutterBottom>
                Refund Eligibility
              </Typography>
              <Typography variant="body2" sx={{ mb: 1 }}>
                • Refund requests must be made within 7 days of purchase.
              </Typography>
              <Typography variant="body2" sx={{ mb: 1 }}>
                • Refunds apply only to technical issues or duplicate payments.
              </Typography>
              <Typography variant="body2">
                • Course access must not exceed 20% usage to qualify.
              </Typography>
            </Paper>
          </Grid>

          {/* Refund Timeline */}
          <Grid item xs={12} md={4}>
            <Paper sx={cardStyle}>
              <AccessTimeIcon
                sx={{ fontSize: 45, color: "#0F6A55", mb: 3 }}
              />
              <Typography variant="h6" fontWeight={600} gutterBottom>
                Refund Timeline
              </Typography>
              <Typography variant="body2" sx={{ mb: 1 }}>
                • Requests are reviewed within 48 business hours.
              </Typography>
              <Typography variant="body2" sx={{ mb: 1 }}>
                • Approved refunds are processed within 5-7 working days.
              </Typography>
              <Typography variant="body2">
                • Amount is credited to original payment method.
              </Typography>
            </Paper>
          </Grid>

          {/* How to Request */}
          <Grid item xs={12} md={4}>
            <Paper sx={cardStyle}>
              <SupportAgentIcon
                sx={{ fontSize: 45, color: "#6A1B9A", mb: 3 }}
              />
              <Typography variant="h6" fontWeight={600} gutterBottom>
                How to Request a Refund
              </Typography>
              <Typography variant="body2" sx={{ mb: 2 }}>
                1️⃣ Send an email to our support team with your Order ID.
              </Typography>
              <Typography variant="body2" sx={{ mb: 2 }}>
                2️⃣ Mention the reason for your refund request clearly.
              </Typography>
              <Typography variant="body2" sx={{ mb: 2 }}>
                3️⃣ Our team will review and respond within 48 hours.
              </Typography>
              <Typography variant="body2">
                4️⃣ If approved, the refund will be initiated immediately.
              </Typography>
            </Paper>
          </Grid>
        </Grid>

        <Divider sx={{ my: 10 }} />

        {/* CONTACT SECTION */}
        <Paper
          sx={{
            p: 6,
            borderRadius: 4,
            textAlign: "center",
            background: "linear-gradient(135deg, #2F6FA5, #0F6A55)",
            color: "#fff",
            boxShadow: "0 15px 40px rgba(0,0,0,0.2)",
          }}
        >
          <ContactSupportIcon sx={{ fontSize: 45, mb: 2 }} />
          <Typography variant="h6" fontWeight={600} gutterBottom>
            Need Assistance?
          </Typography>
          <Typography variant="body2" sx={{ mb: 3 }}>
            If you have questions regarding our refund policy, feel free to
            contact our support team.
          </Typography>

          <Button
            variant="contained"
            sx={{
              backgroundColor: "#fff",
              color: "#2F6FA5",
              fontWeight: 600,
              px: 4,
              py: 1.2,
              borderRadius: 3,
              transition: "0.3s",
              "&:hover": {
                backgroundColor: "#e0e0e0",
                transform: "scale(1.05)",
              },
            }}
          >
            Contact Support
          </Button>
        </Paper>

      </Container>
    </Box>
  );
};

export default Refund;