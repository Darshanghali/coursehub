import { Card, CardActionArea, CardContent, CircularProgress, Container, Grid, Typography } from "@mui/material";
import { AutoStoriesOutlined, CardMembershipOutlined, PlayCircleOutline } from "@mui/icons-material";
import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useRecoilValue } from "recoil";
import { userState } from "../store/atoms/user";
import CourseCard from "./CourseCard";

export default function Dashboard() {
  const navigate = useNavigate(); const user = useRecoilValue(userState); const [courses, setCourses] = useState([]); const [loading, setLoading] = useState(true);
  useEffect(() => { axios.get("http://localhost:3000/users/courses", { headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } }).then(({ data }) => setCourses(data.courses.slice(0, 3))).catch(() => setCourses([])).finally(() => setLoading(false)); }, []);
  const actions = [[<AutoStoriesOutlined />, "Browse Courses", "/courses"], [<PlayCircleOutline />, "My Courses", "/my-courses"], [<CardMembershipOutlined />, "Certificates", "/certificates"]];
  return <Container maxWidth="lg" className="page-section"><section className="dashboard-hero"><Typography variant="h3" fontWeight={800}>Welcome back, {user.username || "Learner"}!</Typography><Typography>Continue your learning journey and make today count.</Typography></section><Grid container spacing={2.5} mb={6}>{actions.map(([icon, label, path]) => <Grid item xs={12} sm={4} key={label}><Card elevation={0} sx={{ border: "1px solid #e2e8f0", borderRadius: 3 }}><CardActionArea onClick={() => navigate(path)}><CardContent className="quick-action">{icon}<Typography fontWeight={800}>{label}</Typography></CardContent></CardActionArea></Card></Grid>)}</Grid><Typography variant="h5" fontWeight={800} mb={2}>Recommended courses</Typography>{loading ? <CircularProgress /> : <div className="all-courses dashboard-courses">{courses.map((course) => <CourseCard key={course._id} course={course} />)}</div>}</Container>;
}
