import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    // Hide scrollbar temporarily
    document.body.style.overflow = "hidden";

    // Smooth scroll to top
    window.scrollTo({ top: 0, behavior: "smooth" });

    // After scroll duration, restore scrollbar
    const timeout = setTimeout(() => {
      document.body.style.overflow = ""; // reset to default
    }, 500); // adjust 500ms depending on scroll speed

    return () => clearTimeout(timeout);
  }, [pathname]);

  return null;
};

export default ScrollToTop;
