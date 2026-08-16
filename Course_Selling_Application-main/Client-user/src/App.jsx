import React, { useEffect } from 'react';
import axios from 'axios';
import { Route, BrowserRouter as Router, Routes } from 'react-router-dom';
import LandingPage from './components/LandingPage';
import { RecoilRoot, useSetRecoilState } from 'recoil';
import { userState } from './store/atoms/user';
import LoginPage from './components/LoginPage';
import RegisterPage from './components/RegisterPage';
import ShowCourses from './components/ShowCourses';
import Courses from './components/CoursePage';
import PurchasedCourses from './components/Purchased';
import Appbar from './components/Appbar';
import backgroundImg from "/Background.svg"
function App() {
  return (
    <RecoilRoot>
      <div 
        style={{
          backgroundImage: `url(${backgroundImg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          height: "100vh",
          width: "100vw",
          alignItems: "center",
          backgroundColor: "black",
          overflow: "auto",
        }}
      >
    <Router>
      <Appbar />
      <InitUser />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element= {<LoginPage />}/>
        <Route path="/register" element={<RegisterPage />} />
         <Route path ="/courses" element = {<ShowCourses />} />
         <Route path ="/courses/:id" element ={<Courses />} />
         <Route path ="/courses/purchased" element ={<PurchasedCourses />} />
      </Routes>
    </Router>
    </div>
    </RecoilRoot>
  );
}

function InitUser() {
  const setUser = useSetRecoilState(userState);
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return;
    axios.get("http://localhost:3000/users/me", { headers: { Authorization: `Bearer ${token}` } })
      .then(({ data }) => setUser({ email: data.username, username: data.username.split("@")[0].toUpperCase(), isLoggedIn: true }))
      .catch(() => { localStorage.removeItem("token"); localStorage.removeItem("isLoggedIn"); localStorage.removeItem("email"); });
  }, [setUser]);
  return null;
}

export default App;
