import Header from "./Header";
import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";

const Main = () => {
  return (
    <>
    <Navbar/>
      
      <Outlet />
    </>
  );
};

export default Main;
