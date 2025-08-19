import React, { useState, useEffect } from "react";
import {
  FaRegEye,
  FaRegBookmark,
  FaBookmark,
  FaHeart,
} from "react-icons/fa";
import { CiEdit, CiHeart } from "react-icons/ci";
import { IoMdNotificationsOutline } from "react-icons/io";
import { HiMiniTrash } from "react-icons/hi2";
import AddNewsForm from "../components/AddNewsForm";
import ModalReadMore from "../components/ModalReadMore";

import {
  useGetAllNewsQuery,
  useDeleteSubCategoryMutation,
  useAddNewsMutation,
  useUpdateHeadlineMutation,
  useSendNotificationMutation,
} from "../redux/AuthApi";
import { useUpdateNewsStatusMutation } from "../redux/NewsApi";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const AddNews = () => {
  const navigate = useNavigate();
  const [showModal, setShowModal] = useState(false);
  const [showReadMore, setShowReadMore] = useState(false);
  const [readMoreNews, setReadMoreNews] = useState(null);
  const [modalMode, setModalMode] = useState("add");
  const [editingNews, setEditingNews] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");

  const {
    data,
    isLoading,
    isError,
    refetch,
    isFetching,
  } = useGetAllNewsQuery();
  const [addNews] = useAddNewsMutation();
  const [deleteSubCategory] = useDeleteSubCategoryMutation();
  const [updateNews] = useUpdateHeadlineMutation();
  // const [moveToLatestNews] = useUpdateNewsStatusMutation();
  const [sendNotification] = useSendNotificationMutation();

  const flattenedNews =
    data?.subcategories?.flatMap((subcat) =>
      subcat.products.map((news) => ({
        ...news,
        subcategoryName: subcat.name,
        subcategoryId: subcat._id,
        date: news.date || subcat.date,
      }))
    ) || [];

  const openAddModal = () => {
    setModalMode("add");
    setEditingNews(null);
    setShowModal(true);
  };

  const openEditModal = (news) => {
    setModalMode("edit");
    setEditingNews(news);
    setShowModal(true);
  };

  const handleModalSubmit = async (formData) => {
    try {
      for (let [key, value] of formData.entries()) {
        // console.log(`${key}:`, value);
      }
      if (
        !formData.get("MainHeadline") ||
        !formData.get("Subheadline") ||
        !formData.get("Description") ||
        !formData.get("image") ||
        !formData.get("serviceIds") ||
        !formData.get("subcategoryMap")
      ) {
        toast.error("सर्व फील्ड आवश्यक आहेत (including image, services, subcategories)");
        return;
      }
      if (modalMode === "add") {
        const addedNews = await addNews(formData).unwrap();
        toast.success("News added successfully");
        // ✅ Send notification
        const notificationData = new FormData();
        notificationData.append("title", formData.get("MainHeadline"));
        notificationData.append("body", formData.get("Subheadline"));
        if (formData.get("image")) {
          notificationData.append("image", formData.get("image"));
        }
        // ✅ Correct way to get the new _id from inserted[0]
        const insertedNewsId = addedNews?.inserted?.[0]?._id;
        if (insertedNewsId) {
          notificationData.append("newsId", insertedNewsId);
        }
        try {
          await sendNotification(notificationData).unwrap();
          toast.success("🔔 Notification sent!");
        } catch (notifyErr) {
          // console.error("Notification failed:", notifyErr);
          toast.error("Notification failed to send.");
        }
      } else {
        await updateNews({ id: editingNews._id, formData }).unwrap();
        toast.success("News updated successfully");
      }
      setShowModal(false);
      refetch();
    } catch (err) {
      // console.error("❌ Submit Error:", err);
      toast.error("Failed to submit news.");
    }
  };

  const urlToFile = async (url, filename) => {
    const res = await fetch(url);
    const blob = await res.blob();
    return new File([blob], filename, { type: blob.type });
  };

  const handleBellClick = async (newsItem) => {
    try {
      const notificationData = new FormData();
      notificationData.append("title", newsItem.MainHeadline);
      notificationData.append("body", newsItem.Subheadline || "Click to read more");

      if (newsItem.image && !newsItem.image.match(/\.(mp4|webm|ogg)$/i)) {
        const imageFile = await urlToFile(newsItem.image, "news.jpg");
        notificationData.append("image", imageFile);
      }
      notificationData.append("newsId", newsItem._id);

      await sendNotification(notificationData).unwrap();
      toast.success("🔔 Notification sent!");
    } catch (err) {
      // console.error("Notification Error:", err);
      toast.error("Failed to send notification");
    }
  };


  const handleDelete = async (newsId) => {
    const confirm = window.confirm("Are you sure you want to delete this news?");
    if (!confirm) return;

    try {
      await deleteSubCategory(newsId).unwrap();
      toast.success("News deleted successfully");
      refetch();
    } catch (err) {
      // console.error("Delete failed:", err);
      toast.error("Failed to delete news");
    }
  };

  return (
    <div className="font-normal font-tiro">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center m-2 space-y-2 sm:space-y-0 sm:space-x-4">
        <h2 className="text-lg">Total News ({flattenedNews.length})</h2>
        <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-2 sm:space-y-0 sm:space-x-2 w-full sm:w-auto">
          <input
            type="text"
            placeholder="Search by headline..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="px-3 py-1 border rounded w-full sm:w-64"
          />
          <button
            className="bg-[#0f1e36] text-white px-4 py-1 rounded w-full sm:w-auto"
            onClick={openAddModal}
          >
            + Add News
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6 bg-[#D9D9D92E] p-4 max-h-[calc(100vh-200px)] overflow-y-scroll">
        {isLoading || isFetching ? (
          <p className="col-span-full text-center text-blue-600">Loading News...</p>
        ) : isError ? (
          <p className="col-span-full text-center text-[#E60023]">Failed to load news.</p>
        ) : [...flattenedNews]
          .sort((a, b) => new Date(b.updatedAt || b.date) - new Date(a.updatedAt || a.date))
          .filter((n) =>
            n.MainHeadline?.toLowerCase().includes(searchQuery.toLowerCase())
          ).length === 0 ? (
          <p className="col-span-full text-center">No news found.</p>
        ) : (
          [...flattenedNews]
            .sort((a, b) => new Date(b.updatedAt || b.date) - new Date(a.updatedAt || a.date))
            .filter((n) =>
              n.MainHeadline?.toLowerCase().includes(searchQuery.toLowerCase())
            )
            .map((n, i) => (
              <div key={n._id || i}>
                <div className="p-4 shadow rounded bg-[#FFFFFF9C] flex flex-col">
                  <div className="text-[#0000006B] mb-2 text-sm">
                    {n.subcategoryName}
                  </div>

                  <div className="w-full h-48 sm:h-36 lg:h-28 overflow-hidden rounded mb-2 bg-[#D9D9D9]">
                    {n.image && n.image.match(/\.(mp4|webm|ogg)$/i) ? (
                      <video
                        src={n.image}
                        controls
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <img
                        src={n.image || "/default-news.png"}
                        alt="news"
                        className="w-full h-full object-cover"
                      />
                    )}
                  </div>

                  <div className="text-xs text-[#0000006B] mb-2">
                    Uploaded On {new Date(n.date || Date.now()).toLocaleDateString()}
                  </div>
                  <h3
                    className="text-lg break-words line-clamp-1 flex-grow"
                    title={n.MainHeadline}
                  >
                    {n.MainHeadline}
                  </h3>
                  <div className="flex justify-between items-center">
                    <button
                      className="text-[#E60023] text-sm underline whitespace-nowrap"
                      onClick={() => {
                        setReadMoreNews(n);
                        setShowReadMore(true);
                      }}
                    >
                      Read More
                    </button>
                    <div className="flex space-x-2">
                      <button className="text-[#12294A]" onClick={() => openEditModal(n)}>
                        <CiEdit />
                      </button>
                      <button className="text-[#E60023]" onClick={() => handleDelete(n._id)}>
                        <HiMiniTrash />
                      </button>
                    </div>
                  </div>
                </div>

                <div className="flex justify-between items-center pt-2 mb-2">
                  <div className="flex space-x-3 text-sm text-gray-600 items-center">
                    <span className="flex items-center">
                      <FaRegEye className="mr-1 ml-1" />
                      {n.ViewBy?.length || 0}
                    </span>
                    <span className="flex items-center">
                      {n.LikeBy?.length > 0 ? (
                        <FaHeart className="mr-1 text-red-600" />
                      ) : (
                        <CiHeart className="mr-1" />
                      )}
                      {n.LikeBy?.length || 0}
                    </span>
                    <span className="flex items-center">
                      {n.savedBy?.length > 0 ? (
                        <FaBookmark className="mr-1" />
                      ) : (
                        <FaRegBookmark className="mr-1" />
                      )}
                      {n.savedBy?.length || 0}
                    </span>

                    {/* 🔔 Bell Notification Icon */}
                    <button
                      onClick={() => handleBellClick(n)}
                      className="text-[#0f1e36] hover:text-blue-700 ml-2 text-lg"
                      title="Send Notification"
                    >
                      <IoMdNotificationsOutline />
                    </button>
                  </div>

                </div>
              </div>
            ))
        )}
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50 px-4">
          <div className="bg-white rounded-lg shadow-lg p-4 sm:p-6 relative w-full max-w-6xl">
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-2 right-3 text-gray-600 hover:text-black text-2xl font-bold"
            >
              &times;
            </button>
            <AddNewsForm
              onSubmit={handleModalSubmit}
              buttonLabel={modalMode === "add" ? "Submit News" : "Submit Changes"}
              defaultValues={modalMode === "edit" ? {
                serviceId: editingNews.serviceId,
                subcategoryId: editingNews.subcategoryId,
                MainHeadline: editingNews.MainHeadline,
                Subheadline: editingNews.Subheadline,
                Description: editingNews.Description,
              } : {}}
            />
          </div>
        </div>
      )}

      {showReadMore && readMoreNews && (
        <ModalReadMore news={readMoreNews} onClose={() => setShowReadMore(false)} />
      )}
    </div>
  );
};

export default AddNews;
