import React, { useContext, useEffect, useState } from "react";
import { logout } from "../../../services/auth.service";
import { useNavigate } from "react-router-dom";
import { UserContext } from "../Home";

function Header() {
  const navigate = useNavigate();
  const user = useContext(UserContext);

  const handleLogout = async () => {
    try {
      const res = await logout();
      if (!res.ok) throw new Error(res.message);

      navigate("/login");
      window.location.reload();
      return;
    } catch (error) {
      console.log(error.response ? error.response.data : error);
    }
  };

  return (
    <header>
      <h1>Welcome</h1>

      <div className="user">
        <h3>{user.name}</h3>
      </div>

      <button onClick={handleLogout}>Log out</button>
    </header>
  );
}

export default Header;
