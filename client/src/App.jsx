import React, { useEffect } from "react";
import { Routes, Route, useNavigate } from "react-router-dom";
import Home from "./pages/Home/Home";
import Signup from "./pages/auth/Signup";
import Login from "./pages/auth/Login";
import axios from "axios";
import { verify } from "./services/auth.service";
import { removeAccessToken, setAccessToken } from "./services/token.service";
import SignupPro from "./pages/Auth/SignupPro";

axios.defaults.baseURL = `${import.meta.env.VITE_SERVER_URL}`;
axios.defaults.withCredentials = true;

function App() {
  const navigate = useNavigate();

  useEffect(() => {
    const verifying = async () => {
      try {
        const data = await verify();
        if (!data.ok) throw new Error(data.message);

        return;
        // console.log(data);
      } catch (error) {
        setAccessToken(null);
        removeAccessToken();
        if (
          window.location.pathname !== "/login" &&
          window.location.pathname !== "/signup"
        ) {
          navigate("/login");
          window.location.reload();
        }
        console.log(error.response ? error.response.data : error);
      }
    };

    verifying();
  }, []);

  return (
    <>
      <Routes>
        <Route path="*" element={<Home />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/signup/:code" element={<SignupPro />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </>
  );
}

export default App;
