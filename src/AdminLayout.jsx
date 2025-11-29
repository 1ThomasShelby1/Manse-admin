import React, { useState, useEffect } from "react";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import { Outlet, useLocation } from "react-router-dom";
import { Toaster } from "react-hot-toast";

const AdminLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const location = useLocation();

  const toggleSidebar = () => setIsSidebarOpen((open) => !open);

  useEffect(() => {
    setIsSidebarOpen(false); // Close on route change
  }, [location]);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024 && isSidebarOpen) {
        setIsSidebarOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [isSidebarOpen]);

  return (
    <div className="flex  w-full overflow-hidden bg-white relative font-tiro">
      {/* Sidebar */}
      <Sidebar isOpen={isSidebarOpen} toggleSidebar={toggleSidebar} />

      {/* Main Content */}
      <div
        className={`flex flex-col flex-1 transition-all duration-300 ${
          isSidebarOpen ? "md:ml-60" : "md:ml-0"
        }`}
      >
        <Header toggleSidebar={toggleSidebar} />

        <main className="flex-1 overflow-y-auto p-2 lg:p-3 xl:p-4">
          <div className="max-w-[1440px] mx-auto w-full">
            <Outlet />
          </div>
        </main>
      </div>

      {/* Global Toasts */}
      <Toaster
        position="top-right"
        toastOptions={{
          className: "font-tiro text-sm",
          duration: 3000,
          style: {
            background: "#333",
            color: "#fff",
            borderRadius: "6px",
          },
        }}
      />
    </div>
  );
};

export default AdminLayout;
