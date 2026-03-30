import React, { useState } from "react";
import NavbarUser from "../components/NavbarUser";
import Footer from "../components/Footer";
import { Outlet } from "react-router-dom";

const UserLayout = () => {
  const [search, setSearch] = useState("");

  return (
    <>
      <NavbarUser s />
      
        <Outlet />
      
      <Footer />
    </>
  );
};

export default UserLayout;
