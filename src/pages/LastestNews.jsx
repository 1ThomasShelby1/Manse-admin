// import { useState, useEffect } from "react";
// import { FaRegEye, FaRegBookmark, FaBookmark, FaHeart } from "react-icons/fa";
// import { CiEdit, CiHeart } from "react-icons/ci";
// import { HiMiniTrash } from "react-icons/hi2";
// import AddNewsForm from "../components/AddNewsForm";
// import ModalReadMore from "../components/ModalReadMore";
// import { useNavigate } from "react-router-dom";
// import {
//   useGetAllLatestNewsProductsQuery,
//   useCreateProductToAddNewsMutation,
//   useDeleteSubCategoryMutation,
//   useUpdateHeadlineMutation,
//   useCreateProductToMainHeadlinesMutation,
// } from "../redux/AuthApi";
// import toast from "react-hot-toast";
// import { useUpdateNewsStatusMutation } from "../redux/NewsApi";

// const LatestNews = () => {
//   const navigate = useNavigate();
//   const [showModal, setShowModal] = useState(false);
//   const [modalMode, setModalMode] = useState("add");
//   const [editingNews, setEditingNews] = useState(null);
//   const [showReadMore, setShowReadMore] = useState(false);
//   const [currentHeadline, setCurrentHeadline] = useState(null);
//   const [newsData, setNewsData] = useState([]);
//   const [searchQuery, setSearchQuery] = useState("");

//   const { data, error, refetch, isLoading } = useGetAllLatestNewsProductsQuery();
//   const [createNews] = useCreateProductToAddNewsMutation();
//   const [MoveToAllNews] = useUpdateNewsStatusMutation();
//   const [MoveToHeadlines] = useCreateProductToMainHeadlinesMutation();
//   const [deleteSubCategory] = useDeleteSubCategoryMutation();
//   const [updateHeadline] = useUpdateHeadlineMutation();

//   useEffect(() => {
//     if (data?.latestNews) {
//       const products = data.latestNews.flatMap(item =>
//         item.products.map(product => ({
//           ...product,
//           subcategoryName: item.subcategoryName,
//         }))
//       ).reverse();
//       setNewsData(products);
//     }
//   }, [data]);

//   useEffect(() => {
//     if (error) {
//       toast.error("Error loading latest news");
//       // console.error("Error loading latest news:", error);
//     }
//   }, [error]);

//   const openAddModal = () => {
//     setModalMode("add");
//     setEditingNews(null);
//     setShowModal(true);
//   };

//   const openEditModal = (news) => {
//     setModalMode("edit");
//     setEditingNews(news);
//     setShowModal(true);
//   };

//   const openReadMore = (headline) => {
//     setCurrentHeadline(headline);
//     setShowReadMore(true);
//   };

//   const handleModalSubmit = async (formData) => {
//     try {
//       if (modalMode === "add") {
//         await createNews(formData).unwrap();
//         toast.success("✅ News added successfully");
//       } else {
//         await updateHeadline({ id: editingNews._id, formData }).unwrap();
//         toast.success("✏️ News updated successfully");
//       }
//       setShowModal(false);
//       setEditingNews(null);
//       refetch();
//     } catch (err) {
//       toast.error("❌ Failed to save news");
//       // console.error("Save failed:", err);
//     }
//   };

//   const handleDelete = async (newsId) => {
//     if (!window.confirm("Are you sure you want to delete this news?")) return;
//     try {
//       await deleteSubCategory(newsId).unwrap();
//       toast.success("🗑️ News deleted successfully");
//       refetch();
//     } catch (err) {
//       toast.error("❌ Failed to delete news");
//       // console.error("Delete failed:", err);
//     }
//   };

//   const handleMoveTo = async (id, type) => {
//     try {
//       if (type === "all") {
//         await MoveToAllNews({ id, status: "approved" }).unwrap();
//         toast.success("✅ Moved to All News");
//         navigate("/addnews");
//       } else if (type === "headlines") {
//         const selected = newsData.find((n) => n._id === id);
//         const payload = {
//           serviceId: selected.serviceId,
//           subcategoryId: selected.subcategoryId,
//           MainHeadline: selected.MainHeadline,
//           Subheadline: selected.Subheadline,
//           Description: selected.Description,
//           image: selected.image,
//         };
//         await MoveToHeadlines(payload).unwrap();
//         toast.success("✅ Moved to Headlines");
//         navigate("/mainheadlines");
//       }
//       refetch();
//     } catch (err) {
//       toast.error("❌ Failed to move");
//       // console.error("Move failed:", err);
//     }
//   };

//   const filteredNews = newsData.filter(news =>
//     news.MainHeadline?.toLowerCase().includes(searchQuery.toLowerCase())
//   );
//   return (
//     <div className="font-normal font-tiro px-2 ">
//       <div className="flex flex-col sm:flex-row justify-end items-start sm:items-center gap-3 mb-4">

//         <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 w-full sm:w-auto">

//           <button
//             className="bg-[#12294A] text-white text-sm px-3 py-2 rounded w-full sm:w-auto"
//             onClick={openAddModal}
//           >
//             + Add News
//           </button>
//         </div>
//       </div>

//       {isLoading ? (
//         <div className="text-center py-10 text-gray-600">Loading news...</div>
//       ) : (
//         <div className="grid h-[calc(100vh-210px)] grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 bg-[#D9D9D92E] p-4 sm:p-2 rounded overflow-auto">
//           {filteredNews.length === 0 ? (
//             <p className="col-span-full text-center text-gray-500">No matching news found.</p>
//           ) : (
//             filteredNews.map((n, i) => (
//               <div key={n._id || i}>
//                 <div className="p-4 shadow rounded bg-white">
//                   <div className="text-[#0000006B] mb-1 text-sm">{n?.subcategoryName}</div>
//                   {n.image && /\.(mp4|webm|ogg)$/i.test(n.image) ? (
//                     <video src={n.image} controls className="w-full h-28 object-cover rounded mb-2 bg-[#D9D9D9]" />
//                   ) : (
//                     <img src={n.image || "/default-news.png"} alt="news" className="w-full h-28 object-cover rounded mb-2 bg-[#D9D9D9]" />
//                   )}
//                   <div className="text-xs text-[#0000006B] mb-1">Uploaded On {new Date(n.createdAt).toLocaleDateString("en-IN")}</div>
//                   <h3 className="text-base font-semibold mb-2 line-clamp-1" title={n.MainHeadline}>{n.MainHeadline}</h3>
//                   <div className="flex justify-between items-center">
//                     <button className="text-[#E60023] text-sm underline" onClick={() => openReadMore(n)}>Read More</button>
//                     <div className="flex space-x-2 text-lg">
//                       <button className="text-[#12294A]" onClick={() => openEditModal(n)}><CiEdit /></button>
//                       <button className="text-[#E60023]" onClick={() => handleDelete(n._id)}><HiMiniTrash /></button>
//                     </div>
//                   </div>
//                 </div>

//                 <div className="flex justify-between items-center pt-2">
//                   <div className="flex gap-2">
//                     <button
//                       className="bg-[#0c2340] text-white text-xs px-3 py-1 rounded"
//                       onClick={async () => {
//                         try {
//                           await MoveToAllNews({ id: n._id, status: "MainHeadlines" }).unwrap();
//                           toast.success("✅ Moved to Headlines");
//                           refetch();
//                           navigate("/mainheadlines");
//                         } catch (err) {
//                           toast.error("❌ Failed to move to Headlines");
//                           // console.error("Move to Headlines failed:", err);
//                         }
//                       }}
//                     >
//                       Move To Headlines
//                     </button>
//                   </div>


//                   <div className="flex space-x-4 text-sm text-[#0000006B]">
//                     <span className="flex items-center"><FaRegEye className="mr-1" />{n.ViewBy?.length || 0}</span>
//                     <span className="flex items-center">{n.LikeBy?.length > 0 ? <FaHeart className="mr-1 text-red-600" /> : <CiHeart className="mr-1" />}{n.LikeBy?.length || 0}</span>
//                     <span className="flex items-center">{n.savedBy?.length > 0 ? <FaBookmark className="mr-1" /> : <FaRegBookmark className="mr-1" />}{n.savedBy?.length || 0}</span>
//                   </div>
//                 </div>
//               </div>
//             ))
//           )}
//         </div>
//       )}
//     </div>
//   );
// };

// export default LatestNews;


import React, { useState } from "react";
import { useSendNotificationMutation } from "../redux/AuthApi";
import toast from "react-hot-toast";

const Notification = () => {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [image, setImage] = useState(null);

  const [sendNotification, { isLoading }] = useSendNotificationMutation();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title.trim() || !body.trim()) {
      toast.error("Title and Body are required!");
      return;
    }

    const formData = new FormData();
    formData.append("title", title);
    formData.append("body", body);
    if (image) {
      formData.append("image", image);
    }

    try {
      await sendNotification(formData).unwrap();
      toast.success("🔔 Notification sent successfully!");
      setTitle("");
      setBody("");
      setImage(null);
    } catch (err) {
      // console.error("Notification error:", err);
      toast.error("❌ Failed to send notification");
    }
  };

  return (
    <div className="font-tiro max-w-2xl mx-auto mt-10 bg-white shadow-md rounded-md p-2">
      <h2 className="text-2xl font-semibold mb-4 text-[#0f1e36]">Send Manual Notification</h2>
      <form onSubmit={handleSubmit} className="space-y-2">
        <div>
          <label className="block mb-1 font-medium text-gray-700">Title</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full border border-gray-300 rounded px-3 py-2"
            placeholder="Enter notification title"
            required
          />
        </div>
        <div>
          <label className="block mb-1 font-medium text-gray-700">Body</label>
          <textarea
            value={body}
            onChange={(e) => setBody(e.target.value)}
            className="w-full border border-gray-300 rounded px-3 py-2"
            placeholder="Enter notification body"
            rows="4"
            required
          />
        </div>

        <div>
          <label className="block mb-1 font-medium text-gray-700">Image (optional)</label>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setImage(e.target.files[0])}
            className="w-full"
          />
        </div>
        <button
          type="submit"
          disabled={isLoading}
          className="bg-[#0f1e36] text-white px-6 py-2 rounded hover:bg-[#12294A] disabled:opacity-50"
        >
          {isLoading ? "Sending..." : "Send Notification"}
        </button>
      </form>
    </div>
  );
};

export default Notification;
