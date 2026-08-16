import { ArrowForward, SchoolOutlined, SpaceDashboardOutlined } from "@mui/icons-material";
import { Box, Button, Chip, Grid, Paper, Stack, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

const adminPortalUrl = import.meta.env.VITE_ADMIN_PORTAL_URL || "http://localhost:5174";

function LandingPage() {
  const navigate = useNavigate();
  return <Box sx={{ maxWidth: 1180, mx: "auto", px: { xs: 2.5, md: 5 }, py: { xs: 7, md: 11 }, color: "white" }}>
    <Grid container spacing={6} alignItems="center">
      <Grid item xs={12} md={6}>
        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .45 }}>
          <Chip label="COURSEHUB LEARNING PLATFORM" sx={{ color: "#ddd6fe", bgcolor: "rgba(124,58,237,.18)", fontWeight: 700, letterSpacing: 1, mb: 2.5 }} />
          <Typography component="h1" sx={{ fontSize: { xs: "2.75rem", md: "4.25rem" }, fontWeight: 800, lineHeight: 1.04, letterSpacing: "-.05em" }}>Learn your way.<br /><Box component="span" sx={{ color: "#a78bfa" }}>Manage with ease.</Box></Typography>
          <Typography sx={{ mt: 2.5, maxWidth: 520, color: "#cbd5e1", fontSize: "1.1rem", lineHeight: 1.7 }}>Choose your portal to continue. Learners can explore and access their courses; administrators can manage the CourseHub catalogue.</Typography>
        </motion.div>
      </Grid>
      <Grid item xs={12} md={6}>
        <Stack spacing={2.25}>
          <Paper component={motion.div} whileHover={{ y: -4 }} elevation={0} sx={{ p: { xs: 2.5, md: 3 }, borderRadius: 4, bgcolor: "rgba(255,255,255,.98)", color: "#172033" }}>
            <Stack direction="row" spacing={2} alignItems="center"><Box sx={{ p: 1.25, borderRadius: 3, bgcolor: "#ede9fe", color: "#6d28d9", display: "grid", placeItems: "center" }}><SchoolOutlined /></Box><Box><Typography variant="h6" fontWeight={800}>I’m a learner</Typography><Typography variant="body2" color="text.secondary">Browse, purchase, and continue learning.</Typography></Box></Stack>
            <Stack direction={{ xs: "column", sm: "row" }} spacing={1.25} sx={{ mt: 2.5 }}><Button variant="contained" endIcon={<ArrowForward />} onClick={() => navigate("/login")}>Learner sign in</Button><Button variant="outlined" onClick={() => navigate("/register")}>Create account</Button></Stack>
          </Paper>
          <Paper component={motion.div} whileHover={{ y: -4 }} elevation={0} sx={{ p: { xs: 2.5, md: 3 }, borderRadius: 4, bgcolor: "rgba(30,41,59,.84)", color: "white", border: "1px solid rgba(255,255,255,.14)" }}>
            <Stack direction="row" spacing={2} alignItems="center"><Box sx={{ p: 1.25, borderRadius: 3, bgcolor: "rgba(167,139,250,.18)", color: "#c4b5fd", display: "grid", placeItems: "center" }}><SpaceDashboardOutlined /></Box><Box><Typography variant="h6" fontWeight={800}>I’m an administrator</Typography><Typography variant="body2" sx={{ color: "#cbd5e1" }}>Create and maintain courses in the admin portal.</Typography></Box></Stack>
            <Button sx={{ mt: 2.5 }} color="secondary" variant="contained" endIcon={<ArrowForward />} onClick={() => window.location.assign(adminPortalUrl)}>Admin sign in</Button>
          </Paper>
        </Stack>
      </Grid>
    </Grid>
  </Box>;
}

export default LandingPage;
