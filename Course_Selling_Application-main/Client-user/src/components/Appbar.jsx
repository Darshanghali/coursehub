import { Button, Container, Stack, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useRecoilValue, useSetRecoilState } from "recoil";
import { userState } from "../store/atoms/user";

export default function Appbar() {
  const navigate = useNavigate(); const user = useRecoilValue(userState); const setUser = useSetRecoilState(userState);
  const logout = () => { localStorage.removeItem("token"); localStorage.removeItem("isLoggedIn"); localStorage.removeItem("email"); setUser({ email: "", username: "", isLoggedIn: false }); navigate("/"); };
  const links = user.isLoggedIn ? [["Home", "/dashboard"], ["Courses", "/courses"], ["My Courses", "/my-courses"], ["Certificates", "/certificates"]] : [["Home", "/"], ["Courses", "/courses"], ["About", "/#about"]];
  return <header className="site-header"><Container maxWidth="lg" className="nav-wrap"><Typography className="brand" onClick={() => navigate(user.isLoggedIn ? "/dashboard" : "/")}>Course<span>Hub</span></Typography><Stack className="nav-links" direction="row" spacing={.5}>{links.map(([label, path]) => <Button key={label} onClick={() => navigate(path)}>{label}</Button>)}{user.isLoggedIn ? <><Button onClick={() => navigate("/dashboard")}>Profile</Button><Button variant="contained" color="primary" onClick={logout}>Logout</Button></> : <><Button onClick={() => navigate("/login")}>Login</Button><Button variant="contained" onClick={() => navigate("/register")}>Get Started</Button></>}</Stack></Container></header>;
}
