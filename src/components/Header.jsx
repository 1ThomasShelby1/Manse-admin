import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

const Header = ({ toggleSidebar }) => {
  const location = useLocation();
  const navigate = useNavigate();

  const pathToTitle = {
    "/": "डॅशबोर्ड",
    "/reporters": "अ‍ॅडमिन सेटिंग",
    "/addcategory": "इव्हेंट जोडा",
    "/addnews/add": "पदाधिकारी जोडा",
    "/addnews/manage": "पदाधिकारी व्यवस्थापन करा",
    "/addblogs": "तक्रार व्यवस्थापन",
  };


  const currentPath = location.pathname;
  const headline = pathToTitle[currentPath] || "Category";

  const clearAllCookies = () => {
    const cookies = document.cookie.split("; ");
    for (const cookie of cookies) {
      const eqPos = cookie.indexOf("=");
      const name = eqPos > -1 ? cookie.substring(0, eqPos) : cookie;
      document.cookie = `${name}=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/`;
    }
  };

  const handleLogout = () => {
    // Clear cookies
    clearAllCookies();

    // Optional: also clear localStorage/sessionStorage
    localStorage.clear();
    sessionStorage.clear();

    // Redirect to signup/login
    navigate("/signup");
  };

  return (
    <div className="bg-orange-600 h-12 flex items-center justify-between px-4 py-10 relative">
      {/* Sidebar Toggle */}
      <div className="flex items-center">
        <button
          onClick={toggleSidebar}
          className="relative h-6 w-6 flex flex-col justify-center items-center md:hidden text-white"
          aria-label="Toggle sidebar"
        >
          <span className="block h-0.5 w-6 bg-current transform transition-all duration-300 -translate-y-1.5" />
          <span className="block h-0.5 w-6 bg-current transition-opacity duration-300 opacity-100" />
          <span className="block h-0.5 w-6 bg-current transform transition-all duration-300 translate-y-1.5" />
        </button>
        <h2 className="text-white text-3xl font-normal ml-6">{headline}</h2>
      </div>

      {/* Logout Button */}
      <button
        onClick={handleLogout}
        className="text-white bg-blue-500 hover:bg-blue-700 px-3 py-1 rounded text-sm font-medium"
      >
        Logout
      </button>
    </div>
  );
};

export default Header;
