import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import logo from "../Assets/MNS-flag-rajmudra-logo.png";
import {
  FaTachometerAlt,
  FaUserEdit,
  FaNewspaper,
  FaBlog,
  FaPlusSquare,
  FaAngleDown,
  FaAngleUp,
} from "react-icons/fa";

const Sidebar = ({ isOpen, toggleSidebar }) => {
  const location = useLocation();

  const [openSubMenu, setOpenSubMenu] = useState(false);
  const [openComplaintMenu, setOpenComplaintMenu] = useState(false);


  return (
    <>
      <div
        className={`
          fixed left-0 z-30 transform transition-transform duration-300
          ${isOpen ? "translate-x-0" : "-translate-x-full"}
          md:relative md:translate-x-0
          bg-orange-600 text-[#FFFFFF9E] min-h-screen w-72 p-5 font-normal
        `}
      >
        <div className='flex justify-center'>
          <img src={logo} className='m-2' />
        </div>

        <ul className="space-y-2 mt-10">

          {/* DASHBOARD */}
          <li>
            <Link
              to="/"
              className={`flex items-center space-x-4 px-2 py-2 rounded ${location.pathname === "/"
                  ? "bg-white text-[#0f1e36] font-semibold"
                  : "text-white hover:bg-white/10"
                }`}
            >
              <FaTachometerAlt />
              <span>डॅशबोर्ड</span>
            </Link>
          </li>

          {/* ADMIN SETTINGS */}
          <li>
            <Link
              to="/reporters"
              className={`flex items-center space-x-4 px-2 py-2 rounded ${location.pathname === "/reporters"
                  ? "bg-white text-[#0f1e36] font-semibold"
                  : "text-white hover:bg-white/10"
                }`}
            >
              <FaUserEdit />
              <span>अ‍ॅडमिन सेटिंग</span>
            </Link>
          </li>

          {/* पदाधिकारी व्यवस्थापन SUBMENU */}
          <li>
            <button
              className="flex items-center justify-between w-full px-2 py-2 rounded text-white hover:bg-white/10"
              onClick={() => setOpenSubMenu(!openSubMenu)}
            >
              <div className="flex items-center space-x-3">
                <FaNewspaper />
                <span>पदाधिकारी व्यवस्थापन</span>
              </div>
              {openSubMenu ? <FaAngleUp /> : <FaAngleDown />}
            </button>

            {openSubMenu && (
              <ul className="ml-10 mt-2 space-y-2">
                {/* Add New */}
                <li>
                  <Link
                    to="/addnews/add"
                    className={`block px-2 py-1 rounded ${location.pathname === "/addnews/add"
                        ? "bg-white text-[#0f1e36] font-semibold"
                        : "text-white hover:bg-white/10"
                      }`}
                  >
                    ➤ पदाधिकारी जोडा
                  </Link>
                </li>

                {/* Manage */}
                <li>
                  <Link
                    to="/addnews/manage"
                    className={`block px-2 py-1 rounded ${location.pathname === "/addnews/manage"
                        ? "bg-white text-[#0f1e36] font-semibold"
                        : "text-white hover:bg-white/10"
                      }`}
                  >
                    ➤ पदाधिकारी व्यवस्थापन करा
                  </Link>
                </li>
              </ul>
            )}
          </li>

          {/* Complaint management */}
          <li>
            {/* Complaint Management Submenu */}
            <li>
              <button
                className="flex items-center justify-between w-full px-2 py-2 rounded text-white hover:bg-white/10"
                onClick={() => setOpenComplaintMenu(!openComplaintMenu)}
              >
                <div className="flex items-center space-x-3">
                  <FaBlog />
                  <span>तक्रार व्यवस्थापन</span>
                </div>
                {openComplaintMenu ? <FaAngleUp /> : <FaAngleDown />}
              </button>

              {openComplaintMenu && (
                <ul className="ml-10 mt-2 space-y-2">

                  <li>
                    <Link
                      to="/addblogs/all"
                      className={`block px-2 py-1 rounded ${location.pathname === "/addblogs/all"
                          ? "bg-white text-[#0f1e36] font-semibold"
                          : "text-white hover:bg-white/10"
                        }`}
                    >
                      ➤ सर्व तक्रारी
                    </Link>
                  </li>

                  <li>
                    <Link
                      to="/addblogs/pending"
                      className={`block px-2 py-1 rounded ${location.pathname === "/addblogs/pending"
                          ? "bg-white text-[#0f1e36] font-semibold"
                          : "text-white hover:bg-white/10"
                        }`}
                    >
                      ➤ प्रलंबित
                    </Link>
                  </li>

                  <li>
                    <Link
                      to="/addblogs/solved"
                      className={`block px-2 py-1 rounded ${location.pathname === "/addblogs/solved"
                          ? "bg-white text-[#0f1e36] font-semibold"
                          : "text-white hover:bg-white/10"
                        }`}
                    >
                      ➤ निकाली
                    </Link>
                  </li>

                  <li>
                    <Link
                      to="/addblogs/new"
                      className={`block px-2 py-1 rounded ${location.pathname === "/addblogs/new"
                          ? "bg-white text-[#0f1e36] font-semibold"
                          : "text-white hover:bg-white/10"
                        }`}
                    >
                      ➤ नवीन तक्रार नोंदवा
                    </Link>
                  </li>

                </ul>
              )}
            </li>

          </li>

          {/* Event */}
          <li>
            <Link
              to="/addcategory"
              className={`flex items-center space-x-4 px-2 py-2 rounded ${location.pathname === "/addcategory"
                  ? "bg-white text-[#0f1e36] font-semibold"
                  : "text-white hover:bg-white/10"
                }`}
            >
              <FaPlusSquare />
              <span>इव्हेंट जोडा</span>
            </Link>
          </li>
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
