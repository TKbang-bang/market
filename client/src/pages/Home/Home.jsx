import React, { createContext, useEffect, useState } from "react";
import Header from "./Components/Header";
import Nav from "./Components/Nav";
import Main from "./Main/Main";
import "./home.css";
import { gettingUser } from "../../services/user.service";
import { Routes, Route } from "react-router-dom";
import CreateProduct from "./Main/CreateProduct";

export const UserContext = createContext();

function Home() {
  const [user, setUser] = useState({});

  useEffect(() => {
    const getUser = async () => {
      try {
        const user = await gettingUser();
        if (!user.ok) throw new Error(user.message);

        setUser(user.user);
      } catch (error) {
        console.log(error.response ? error.response.data : error);
      }
    };

    getUser();
  }, []);

  return (
    <UserContext.Provider value={user}>
      <section className="home">
        <Header />
        <Nav />
        <Routes>
          <Route path="/" element={<Main />} />
          <Route path="/create" element={<CreateProduct />} />
        </Routes>
      </section>
    </UserContext.Provider>
  );
}

export default Home;
