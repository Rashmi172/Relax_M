import { createBrowserRouter } from "react-router-dom";
import App from "../App";
import Home from "../pages/Home/Home";
import Services from "../pages/Services/Services";
import About from "../pages/About/About";
import Blog from "../pages/Blog/Blog";
import Download from "../pages/Download/Download";
import Contact from "../pages/Contact/Contact";
import FAQ from "../pages/FAQ/FAQ";
import Terms from "../pages/Terms/Terms";
import PrivacyPolicy from "../pages/PrivacyPolicy/PrivacyPolicy";

const router = createBrowserRouter(
  [
    {
      path: "/",
      element: <App />,
      children: [
        {
          index: true,
          element: <Home />,
        },
          {
            path:'/services',    
            element: <Services />,
        },
          {
            path:'/about',    
            element: <About />,
        },  
         {
            path:'/blog',    
            element: <Blog />,
        },  
           {
            path:'/download',    
            element: <Download />,
        },  
           {
            path:'/contact',    
            element: <Contact />,
        },  
        { path: '/terms', element: <Terms /> }, 
        { path: '/faq', element: <FAQ /> },
        { path: '/privacy-policy', element: <PrivacyPolicy /> },

      ],
    },
  ],
  {
    future: {
      v7_startTransition: true,
    },
  }
);

export default router;
