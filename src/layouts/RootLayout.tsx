import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const RootLayout = () => {
  return (
    <div className="flex flex-col justify-between items-center ">
      <Navbar />
      <Outlet />
      <Footer />
    </div>
  );
};

export default RootLayout;
