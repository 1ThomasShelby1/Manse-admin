import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
// import { FaTrash, FaDownload } from "react-icons/fa";
import toast from "react-hot-toast";

// import { jsPDF } from "jspdf";
// import { autoTable } from "jspdf-autotable";

import blog from "../Assets/blog.svg";
// import user from "../Assets/users.svg";
import reporter from "../Assets/reporter.svg";
import category from "../Assets/category.svg";
import news from "../Assets/news.svg";

import { useGetAllApprovedBlogsQuery } from "../redux/BlogApi";
import {
  useDeleteUserByIdMutation,
  // useGetAllUsersQuery,
} from "../redux/UserApi";
// import { useGetAllNewsRequestsQuery } from "../redux/NewsApi";
import {
  useGetAllCategoryQuery,
  useGetAllNewsQuery,
  useGetAllReportersQuery,
} from "../redux/AuthApi";

const Dashboard = () => {
  const navigate = useNavigate();

  const { data: blogData, isLoading: blogLoading } = useGetAllApprovedBlogsQuery();
  const { data: categoryData } = useGetAllCategoryQuery();
  const { data: reporterData } = useGetAllReportersQuery();
  // const {
  //   data: usersData,
  //   isLoading: usersLoading,
  //   refetch,
  // } = useGetAllUsersQuery();
  const {
    data,
    newsLoading
  } = useGetAllNewsQuery();
  // const [deleteUserById] = useDeleteUserByIdMutation();

  // const [searchTerm, setSearchTerm] = useState("");
 const flattenedNews =
    data?.subcategories?.flatMap((subcat) =>
      subcat.products.map((news) => ({
        ...news,
        subcategoryName: subcat.name,
        subcategoryId: subcat._id,
        date: news.date || subcat.date,
      }))
    ) || [];

  const blogCount = Array.isArray(blogData?.data)
    ? blogData.data.length
    : 0;
  const categoryCount = Array.isArray(categoryData)
    ? categoryData.length
    : 0;
  const reporterCount = Array.isArray(reporterData?.reporters)
    ? reporterData.reporters.length
    : 0;

  // const users = Array.isArray(usersData?.users)
  //   ? usersData.users
  //   : Array.isArray(usersData)
  //   ? usersData
  //   : [];

  // const filteredUsers = users.filter((u) =>
  //   u?.Name?.toLowerCase().includes(searchTerm.toLowerCase())
  // );

  // useEffect(() => {
  //   if (flattenedNews?.subcategories) {
  //     const count = newsData.subcategories
  //       .filter((sc) => Array.isArray(sc.products) && sc.products.length > 0)
  //       .reduce((sum, sc) => sum + sc.products.length, 0);
  //     setNewsCount(count);
  //   }
  // }, [flattenedNews]);

  // const handleDelete = async (userId) => {
  //   if (window.confirm("Are you sure you want to delete this user?")) {
  //     try {
  //       await deleteUserById(userId).unwrap();
  //       toast.success("🗑️ User deleted successfully");
  //       refetch();
  //     } catch (error) {
  //       console.error("Failed to delete user:", error);
  //       toast.error("❌ Failed to delete user");
  //     }
  //   }
  // };

  // const handleDownloadUsersPDF = () => {
  //   const doc = new jsPDF({ orientation: "landscape", unit: "pt", format: "A4" });
  //   doc.setFontSize(14);
  //   doc.text("Users List", 40, 40);

  //   const headers = ["Name", "Contact", "Registered", "];
  //   const body = filteredUsers.map((u) => [
  //     u.Name || "",
  //     // u.email || "",
  //     u.contactNo || "",
  //     u.createdAt ? new Date(u.createdAt).toLocaleDateString() : "",
  //     // u.address || "",
  //   ]);

  //   autoTable(doc, {
  //     head: [headers],
  //     body,
  //     startY: 60,
  //     theme: "grid",
  //     headStyles: { fillColor: [15, 30, 54], textColor: 255 },
  //     styles: { fontSize: 10, cellPadding: 4 },
  //     margin: { left: 40, right: 40 },
  //   });

  //   doc.save("users_list.pdf");
  // };

  const summaryData = [
    // {
    //   title: "Users",
    //   count: usersLoading ? "..." : users.length,
    //   img: user,
    //   onClick: () => navigate("/manageusers"),
    // },
    {
      title: "Reporters",
      count: reporterCount,
      img: reporter,
      onClick: () => navigate("/reporters"),
    },
    {
      title: "Categories",
      count: categoryCount,
      img: category,
      onClick: () => navigate("/addcategory"),
    },
    {
      title: "News",
      count: newsLoading ? "..." : flattenedNews.length,
      img: news,
      onClick: () => navigate("/addnews"),
    },
    {
      title: "Pooja",
      count: blogLoading ? "..." : blogCount,
      img: blog,
      onClick: () => navigate("/addblogs"),
    },
  ];

  return (
    <div className="p-4 bg-[#D9D9D980] font-tiro text-sm sm:text-base">
      {/* Summary Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-5 mb-4">
        {summaryData.map((item, i) => (
          <div
            key={i}
            onClick={item.onClick}
            className="cursor-pointer p-3 flex flex-col items-center justify-center bg-white rounded-xl shadow-md hover:bg-gray-100 transition"
          >
            <img src={item.img} alt={item.title} className="h-8 w-8 mb-2" />
            <p className="text-gray-700 font-semibold text-center">{item.title}</p>
            <p className="text-[#12294A] text-xl sm:text-2xl font-bold">{item.count}</p>
          </div>
        ))}
      </div>

      {/* Search Input + Download Button */}

    </div>
  );
};

export default Dashboard;




// <div className="flex justify-end mb-2">
//       <input
//         type="text"
//         value={searchTerm}
//         onChange={(e) => setSearchTerm(e.target.value)}
//         placeholder="Search users by name..."
//         className="px-4 py-2 border rounded-md w-full sm:w-64 text-sm"
//       />
//       <FaDownload
//         className="text-blue-600 cursor-pointer ml-3"
//         size={20}
//         title="Download users list as PDF"
//         onClick={handleDownloadUsersPDF}
//       />
//     </div>

//     {/* User Table (Desktop) */}
//     <div className="hidden sm:block border border-gray-300 rounded bg-white overflow-hidden">
//       <div className="max-h-[calc(100vh-400px)] overflow-y-auto">
//         <table className="w-full text-sm table-fixed">
//           <thead className="bg-[#0f1e36] text-white sticky top-0 z-10">
//             <tr>
//               <th className="text-left p-3 w-[20%]">Name</th>
//               {/* <th className="text-left p-3 w-[20%]">Email</th> */}
//               <th className="text-left p-3 w-[15%]">Contact No</th>
//               <th className="text-left p-3 w-[15%]">Registered On</th>
//               {/* <th className="text-left p-3 w-[20%]">Address</th> */}
//               <th className="text-left p-3 w-[10%]">Action</th>
//             </tr>
//           </thead>
//           <tbody>
//             {filteredUsers.length === 0 ? (
//               <tr>
//                 <td colSpan={6} className="text-center p-4 text-gray-500">
//                   No users found.
//                 </td>
//               </tr>
//             ) : (
//               filteredUsers.map((u, idx) => (
//                 <tr
//                   key={u._id || idx}
//                   className={`hover:bg-gray-100 ${
//                     idx % 2 === 0 ? "bg-white" : "bg-[#f9f9f9]"
//                   }`}
//                 >
//                   <td className="p-3 truncate">{u.Name || "N/A"}</td>
//                   {/* <td className="p-3 truncate">{u.email || "N/A"}</td> */}
//                   <td className="p-3">{u.contactNo || "N/A"}</td>
//                   <td className="p-3">
//                     {u.createdAt
//                       ? new Date(u.createdAt).toLocaleDateString()
//                       : "N/A"}
//                   </td>
//                   {/* <td className="p-3 truncate">{u.address || "N/A"}</td> */}
//                   <td className="p-3 text-center">
//                     <FaTrash
//                       className="text-[#E60023] cursor-pointer hover:text-red-600"
//                       size={18}
//                       title="Delete User"
//                       onClick={() => handleDelete(u._id)}
//                     />
//                   </td>
//                 </tr>
//               ))
//             )}
//           </tbody>
//         </table>
//       </div>
//     </div>

//     {/* Mobile Layout (unchanged as before) */}
//     <div className="sm:hidden bg-white rounded mt-5 border border-gray-200 overflow-hidden">
//       {/* your original mobile view */}
//       <div className="bg-[#0f1e36] text-white p-2 font-semibold text-center">
//         User Details
//       </div>
//       <div className="max-h-[360px] overflow-y-auto">
//         {filteredUsers.length === 0 ? (
//           <div className="p-4 text-center text-gray-500">No users found.</div>
//         ) : (
//           filteredUsers.map((u, idx) => (
//             <div
//               key={u._id || idx}
//               className={`p-3 border-b ${
//                 idx % 2 === 0 ? "bg-white" : "bg-[#f9f9f9]"
//               }`}
//             >
//               <p>
//                 <span className="font-semibold">Name:</span> {u.Name || "N/A"}
//               </p>
//               {/* <p>
//                 <span className="font-semibold">Email:</span> {u.email || "N/A"}
//               </p> */}
//               <p>
//                 <span className="font-semibold">Contact:</span> {u.contactNo || "N/A"}
//               </p>
//               <p>
//                 <span className="font-semibold">Registered:</span>{" "}
//                 {u.createdAt
//                   ? new Date(u.createdAt).toLocaleDateString()
//                   : "N/A"}
//               </p>
//               {/* <p>
//                 <span className="font-semibold">Address:</span> {u.address || "N/A"}
//               </p> */}
//               <div className="text-right mt-2">
//                 <FaTrash
//                   className="text-[#E60023] cursor-pointer hover:text-red-600"
//                   title="Delete User"
//                   onClick={() => handleDelete(u._id)}
//                 />
//               </div>
//             </div>
//           ))
//         )}
//       </div>
//     </div>

//     {/* View All Users Link */}
//     <div className="text-right mt-4 text-xs sm:text-sm text-gray-600 pr-2">
//       <button
//         className="underline hover:text-blue-600"
//         onClick={() => navigate("/manageusers")}
//       >
//         View All Users
//       </button>
//     </div>