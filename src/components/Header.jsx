import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

const Header = ({ toggleSidebar }) => {
  const location = useLocation();
  const navigate = useNavigate();

  // Map route paths to headlines
  const pathToTitle = {
    "/": "Dashboard",
    "/manageusers": "Manage Users",
    "/reporters": "Reporters",
    "/addcategory": "Categories",
    "/category/:id": "Category",
    "/mainheadlines": "Main Headlines",
    "/addnews": "All News",
    "/addblogs": "Trending Blogs",
    "/allsubjects": "All Subjects",
    "/newsrequest": "News Requests",
    "/latestnews": "Latest News",
    "/addepaper": "Add E - Paper",
  };

  const currentPath = location.pathname;
  const headline = pathToTitle[currentPath] || "Category";

  const handleLogout = () => {
    // Later: clear token/localStorage/etc
    navigate("/signup");
  };

  return (
    <div className="bg-[#0f1e36] h-12 flex items-center justify-between px-4 py-10 relative">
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
        className="text-white bg-[#E60023] hover:bg-red-700 px-3 py-1 rounded text-sm font-medium"
      >
        Logout
      </button>
    </div>
  );
};

export default Header;
