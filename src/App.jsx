import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Header from "@components/Header/Header.jsx";
import Footer from "@components/Footer/Footer.jsx";
import "@styles/variables.css";
import "@styles/global.css";
import Services from "@pages/Services/Services";

export default function App() {
  const location = useLocation();
  const darkThemeRoutes = ["/about", "/blog", "/services", "/download", "/contact"];
  const isDarkTheme = darkThemeRoutes.includes(location.pathname);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  useEffect(() => {
    import("bootstrap/dist/js/bootstrap.bundle.min.js");
  }, []);

  return (
    <div
      className={`app-wrapper ${isDarkTheme ? "dark-theme" : "light-theme"}`}
    >
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

// In your router configuration:
// {
//   path: '/services',
//   element: <Services />
// }
