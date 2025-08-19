import React from "react";
import { Link, useLocation } from "react-router-dom";
import {
  FaTachometerAlt,
  FaUsersCog,
  FaUserEdit,
  FaPlusSquare,
  FaNewspaper,
  FaBlog,
  FaBook,
  FaEnvelopeOpenText,
  FaRegClock,
  FaHeading,
} from "react-icons/fa";

const menuItems = [
  { label: "Dashboard", icon: <FaTachometerAlt />, href: "/" },
  // { label: "Manage Users", icon: <FaUsersCog />, href: "/manageusers" },
  { label: "Reporters", icon: <FaUserEdit />, href: "/reporters" },
  // { label: "Main Headlines", icon: <FaHeading />, href: "/mainheadlines" },
  { label: "Add News", icon: <FaNewspaper />, href: "/addnews" },
  { label: "Add Blogs", icon: <FaBlog />, href: "/addblogs" },
  { label: "Add Category", icon: <FaPlusSquare />, href: "/addcategory" },
  { label: "All Subjects", icon: <FaBook />, href: "/allsubjects" },
  { label: "News Requests", icon: <FaEnvelopeOpenText />, href: "/newsrequest" },
  { label: "Add E-Paper", icon: <FaRegClock />, href: "/addepaper" },
  { label: "Notification", icon: <FaRegClock />, href: "/latestnews" },
];

const Sidebar = ({ isOpen, toggleSidebar }) => {
  const location = useLocation();

  return (
    <>
      <div
        className={`
          fixed  left-0 z-30 transform transition-transform duration-300
          ${isOpen ? "translate-x-0" : "-translate-x-full"}
          md:relative md:translate-x-0
          bg-[#0f1e36] text-[#FFFFFF9E] min-h-screen w-52 p-5 font-normal
        `}
      >
        <h1 className="text-[#E60023] text-4xl font-tiro px-2 py-4 ">शुभ प्रभात</h1>
        <ul className="space-y-2 mt-2">
          {menuItems.map((item, idx) => {
            const isActive = location.pathname === item.href;

            return (
              <li key={idx} className="md:cursor-pointer">
                <Link
                  to={item.href}
                  onClick={() => isOpen && toggleSidebar()}
                  className={`flex items-center space-x-4 px-2 py-2 rounded transition-all
                    ${isActive ? "bg-white text-[#0f1e36] font-semibold" : "text-white hover:bg-white/10"}
                  `}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>

      {isOpen && (
        <div
          className="fixed inset-0 bg-black opacity-50 z-20 md:hidden"
          onClick={toggleSidebar}
        />
      )}
    </>
  );
};

export default Sidebar;
