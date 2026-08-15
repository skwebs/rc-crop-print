import { Outlet } from "react-router-dom";
// import Footer from "./components/Footer/Footer";
import { useEffect } from "react";
import { useSelector } from "react-redux";

const Layout = () => {
  const title = useSelector((state) => state.title);
  useEffect(() => {
    document.title = title;
  }, [title]);

  return (
    <div className="flex min-h-screen flex-col bg-slate-100 text-slate-900">
      <main className="flex-1">
        <Outlet />
      </main>
      {/* <Footer /> */}
    </div>
  );
};

export default Layout;
