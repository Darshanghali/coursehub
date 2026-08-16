import { AdminPanelSettingsOutlined, ArrowForward, SchoolOutlined } from "@mui/icons-material";
import { Box, Button, Container, Paper, Stack, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";

const adminPortalUrl = import.meta.env.VITE_ADMIN_PORTAL_URL || "http://localhost:5174";

export default function LoginSelection() {
  const navigate = useNavigate();
  return <Container maxWidth="md" className="page-section"><Box textAlign="center" mb={5}><Typography variant="h3" fontWeight={800}>Welcome Back to CourseHub</Typography><Typography color="text.secondary" mt={1}>Choose the portal that matches how you use CourseHub.</Typography></Box>
    <Stack direction={{ xs: "column", md: "row" }} spacing={3}><PortalCard icon={<SchoolOutlined />} title="I’m a Learner" description="Login to browse courses, purchase courses, learn, and access your certificates." button="Learner Login" onClick={() => navigate("/login/learner")} /><PortalCard dark icon={<AdminPanelSettingsOutlined />} title="I’m an Instructor/Admin" description="Login to create, manage, publish, and update courses." button="Admin Login" onClick={() => window.location.assign(`${adminPortalUrl}/signin`)} /></Stack>
  </Container>;
}
function PortalCard({ icon, title, description, button, onClick, dark }) { return <Paper elevation={0} sx={{ p: 4, flex: 1, borderRadius: 4, color: dark ? "#fff" : "#172033", bgcolor: dark ? "#18253f" : "#fff", border: "1px solid", borderColor: dark ? "#263756" : "#e2e8f0" }}><Box className="portal-icon">{icon}</Box><Typography variant="h5" fontWeight={800} mt={2}>{title}</Typography><Typography sx={{ color: dark ? "#cbd5e1" : "text.secondary", lineHeight: 1.65, mt: 1.5, minHeight: 78 }}>{description}</Typography><Button fullWidth variant="contained" color={dark ? "secondary" : "primary"} endIcon={<ArrowForward />} onClick={onClick} sx={{ mt: 3 }}>{button}</Button></Paper>; }
