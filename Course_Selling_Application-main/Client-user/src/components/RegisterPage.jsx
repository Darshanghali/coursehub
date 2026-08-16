import { Alert, Box, Button, CircularProgress, TextField, Typography } from "@mui/material";
import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSetRecoilState } from "recoil";
import { userState } from "../store/atoms/user";
import { AuthLayout } from "./LoginPage";

export default function RegisterPage() { const [form, setForm] = useState({ email: "", password: "" }); const [loading, setLoading] = useState(false); const [error, setError] = useState(""); const navigate = useNavigate(); const setUser = useSetRecoilState(userState);
  const submit = async (event) => { event.preventDefault(); setLoading(true); setError(""); try { const { data } = await axios.post("http://localhost:3000/users/signup", { username: form.email, password: form.password }); localStorage.setItem("token", data.token); localStorage.setItem("email", form.email); localStorage.setItem("isLoggedIn", "true"); setUser({ email: form.email, username: form.email.split("@")[0], isLoggedIn: true }); navigate("/dashboard"); } catch (err) { setError(err.response?.data?.message || "Unable to create your account."); } finally { setLoading(false); } };
  return <AuthLayout title="Start learning today" subtitle="Create your free CourseHub learner account."><Box component="form" onSubmit={submit}><TextField required fullWidth label="Email" type="email" margin="normal" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /><TextField required fullWidth label="Password" helperText="Use at least 8 characters." type="password" margin="normal" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />{error && <Alert severity="error" sx={{ mt: 2 }}>{error}</Alert>}<Button fullWidth type="submit" variant="contained" size="large" sx={{ mt: 3 }} disabled={loading}>{loading ? <CircularProgress size={22} color="inherit" /> : "Create account"}</Button><Typography variant="body2" align="center" mt={2}>Already have an account? <Button size="small" onClick={() => navigate("/login/learner")}>Sign in</Button></Typography></Box></AuthLayout>; }
