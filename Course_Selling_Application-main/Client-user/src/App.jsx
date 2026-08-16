import { useEffect } from "react";
import axios from "axios";
import { BrowserRouter as Router, Navigate, Route, Routes } from "react-router-dom";
import { RecoilRoot, useSetRecoilState } from "recoil";
import { userState } from "./store/atoms/user";
import Appbar from "./components/Appbar";
import LandingPage from "./components/LandingPage";
import LoginSelection from "./components/LoginSelection";
import LoginPage from "./components/LoginPage";
import RegisterPage from "./components/RegisterPage";
import Dashboard from "./components/Dashboard";
import ShowCourses from "./components/ShowCourses";
import CoursePage from "./components/CoursePage";
import PurchasedCourses from "./components/Purchased";

function RequireAuth({ children }) {
  return localStorage.getItem("token") ? children : <Navigate to="/login/learner" replace />;
}

function App() {
  return <RecoilRoot><Router><div className="app-shell"><Appbar /><InitUser /><Routes>
    <Route path="/" element={<LandingPage />} />
    <Route path="/login" element={<LoginSelection />} />
    <Route path="/login/learner" element={<LoginPage />} />
    <Route path="/register" element={<RegisterPage />} />
    <Route path="/dashboard" element={<RequireAuth><Dashboard /></RequireAuth>} />
    <Route path="/courses" element={<ShowCourses />} />
    <Route path="/courses/:id" element={<RequireAuth><CoursePage /></RequireAuth>} />
    <Route path="/my-courses" element={<RequireAuth><PurchasedCourses /></RequireAuth>} />
    <Route path="/certificates" element={<RequireAuth><PurchasedCourses certificatesOnly /></RequireAuth>} />
    <Route path="/courses/purchased" element={<Navigate to="/my-courses" replace />} />
    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes></div></Router></RecoilRoot>;
}

function InitUser() {
  const setUser = useSetRecoilState(userState);
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return;
    axios.get("http://localhost:3000/users/me", { headers: { Authorization: `Bearer ${token}` } })
      .then(({ data }) => setUser({ email: data.username, username: data.username.split("@")[0], isLoggedIn: true }))
      .catch(() => { localStorage.removeItem("token"); localStorage.removeItem("isLoggedIn"); localStorage.removeItem("email"); setUser({ email: "", username: "", isLoggedIn: false }); });
  }, [setUser]);
  return null;
}

export default App;
