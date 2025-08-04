import React, { useState, useEffect } from "react";
import {
  FaRegEye,
  FaRegBookmark,
  FaBookmark,
  FaHeart,
} from "react-icons/fa";
import { CiEdit, CiHeart } from "react-icons/ci";
import { HiMiniTrash } from "react-icons/hi2";
import { useNavigate } from "react-router-dom";
import ModalReadMore from "../components/ModalReadMore";
import AddBlogsForm from "../components/AddNewsForm";
import toast from "react-hot-toast";
import { useSendNotificationMutation } from "../redux/AuthApi"; // or wherever it’s defined
import {
  useGetAllApprovedBlogsQuery,
  useAddBlogByAdminMutation,
  useUpdateBlogByAdminMutation,
  useDeleteBlogByAdminMutation,
} from "../redux/BlogApi";
import { IoMdNotificationsOutline } from "react-icons/io";

const AddBlogs = () => {
  const navigate = useNavigate();
  const { data, isLoading, isFetching, isError, refetch } =
    useGetAllApprovedBlogsQuery();

  const [blogs, setBlogs] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [modalMode, setModalMode] = useState("add"); // "add" or "edit"
  const [editingBlog, setEditingBlog] = useState(null);
  const [showReadMore, setShowReadMore] = useState(false);
  const [readMoreBlog, setReadMoreBlog] = useState(null);

  const [addBlog] = useAddBlogByAdminMutation();
  const [updateBlog] = useUpdateBlogByAdminMutation();
  const [deleteBlog] = useDeleteBlogByAdminMutation();
  const [sendNotification] = useSendNotificationMutation();

  // Safely extract blogs array from the API response
  useEffect(() => {
    if (data?.success && Array.isArray(data.data)) {
      setBlogs(data.data);
    } else {
      setBlogs([]);
      console.warn("Unexpected blogs payload:", data);
    }
  }, [data]);

  const openAddModal = () => {
    setModalMode("add");
    setEditingBlog(null);
    setShowModal(true);
  };

  const openEditModal = (n) => {
    setModalMode("edit");
    setEditingBlog(n);
    setShowModal(true);
  };

  const handleModalSubmit = async (formData) => {
    try {
      if (
        !formData.get("MainHeadline") ||
        !formData.get("Subheadline") ||
        !formData.get("Description") ||
        (modalMode === "add" && !formData.get("image"))
      ) {
        toast.error("सर्व फील्ड आवश्यक आहेत");
        return;
      }

      if (modalMode === "add") {
        await addBlog(formData).unwrap();
        toast.success("Blog added successfully");
      } else {
        await updateBlog({ id: editingBlog._id, formData }).unwrap();
        toast.success("Blog updated successfully");
      }

      refetch();
      setShowModal(false);
    } catch (err) {
      console.error(err);
      toast.error("Failed operation");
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
      console.error("Notification Error:", err);
      toast.error("Failed to send notification");
    }
  };



  const handleDelete = async (n) => {
    if (!window.confirm("Delete this blog?")) return;
    try {
      await deleteBlog(n._id).unwrap();
      toast.success("Blog deleted");
      refetch();
    } catch (err) {
      console.error(err);
      toast.error("Failed to delete blog");
    }
  };

  const filteredBlogs = blogs
    .filter((n) =>
      n.MainHeadline?.toLowerCase().includes(searchQuery.toLowerCase())
    )
    .sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));

  return (
    <div className="font-tiro font-normal">
      <div className="flex flex-col sm:flex-row justify-between items-center mb-4 space-y-2 sm:space-y-0 sm:space-x-4">
        <h2 className="text-lg">
          Total Trending Blogs ({filteredBlogs.length})
        </h2>
        <div className="flex space-x-2 w-full sm:w-auto">
          <input
            type="text"
            placeholder="Search by headline..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="px-3 py-1 border rounded w-full sm:w-64"
          />
          <button
            className="bg-[#0f1e36] text-white px-4 py-1 rounded"
            onClick={openAddModal}
          >
            + Add Blog
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 bg-[#D9D9D92E] p-4 max-h-[calc(100vh-200px)] overflow-y-auto">
        {(isLoading || isFetching) ? (
          <p className="col-span-full text-center text-blue-600">
            Loading blogs...
          </p>
        ) : isError ? (
          <p className="col-span-full text-center text-red-500">
            Failed to load blogs.
          </p>
        ) : filteredBlogs.length === 0 ? (
          <p className="col-span-full text-center text-gray-500">
            No blogs available.
          </p>
        ) : (
          filteredBlogs.map((n) => (
            <div
              key={n._id}
              className="p-4 rounded bg-white flex flex-col shadow-sm"
            >
              <img
                src={n.image}
                alt={n.MainHeadline}
                className="w-full h-40 object-cover rounded mb-2"
              />
              <div className="text-xs text-gray-500 mb-1">
                Uploaded On{" "}
                {new Date(n.updatedAt).toLocaleDateString()}
              </div>
              <h3 className="text-lg line-clamp-2 flex-grow">
                {n.MainHeadline}
              </h3>

              <div className="flex justify-between items-center mt-2">
                <button
                  className="text-[#E60023] text-sm underline"
                  onClick={() => {
                    setReadMoreBlog(n);
                    setShowReadMore(true);
                  }}
                >
                  Read More
                </button>
                <div className="flex space-x-2 items-center">
                  <button onClick={() => openEditModal(n)}>
                    <CiEdit />
                  </button>
                  <button onClick={() => handleDelete(n)}>
                    <HiMiniTrash />
                  </button>

                </div>
              </div>


              <div className="flex space-x-3 text-sm text-gray-600 items-center mt-2">
                <span className="flex items-center">
                  <FaRegEye className="mr-1" />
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
                <button
                  onClick={() => handleBellClick(n)}
                  title="Send Notification"
                  className="text-[#0f1e36] hover:text-blue-700 text-lg"
                >
                  <IoMdNotificationsOutline />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-4xl relative max-h-[90vh] overflow-auto">
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-3 right-4 text-2xl"
            >
              &times;
            </button>
            <AddBlogsForm
              mode={modalMode}
              defaultValues={modalMode === "edit" && editingBlog ? editingBlog : {}}
              onSubmit={handleModalSubmit}
            />

          </div>
        </div>
      )}
      {showReadMore && readMoreBlog && (
        <ModalReadMore
          news={readMoreBlog}
          onClose={() => setShowReadMore(false)}
        />
      )}
    </div>
  );
};

export default AddBlogs;
