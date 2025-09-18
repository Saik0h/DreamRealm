import { Outlet } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";

const Layout = () => {
  return (
    <>
      <Header />
      <main className="p-8 m-auto flex flex-col items-center justify-center flex-1 bg-gradient-to-b from-purple-900 to-blue-900 text-white">
        <Outlet />
      </main>
      <Footer />
    </>
  );
};

export default Layout;
