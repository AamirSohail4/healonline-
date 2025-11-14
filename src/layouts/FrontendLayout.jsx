import { Outlet } from "react-router-dom";
import { Header } from "./Header";
import { Footer } from "./footer/Footer";
import { Sidebar } from "./Sidebar";
import { useState } from "react";

export const FrontendLayout = () => {
  const [isSidebarVisible, setIsSidebarVisible] = useState(false);

  const toggleSidebar = () => {
    setIsSidebarVisible(!isSidebarVisible);
    console.log("Sidebar toggled");
  };

  return (
    <div className="main_container">
      <Sidebar isVisible={isSidebarVisible} toggleSidebar={toggleSidebar} />
      <Header toggleSidebar={toggleSidebar} />
      <Outlet />
      <div className="main-footerf">
        <Footer />
      </div>
    </div>
  );
};
