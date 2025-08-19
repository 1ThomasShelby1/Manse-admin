import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import {
  FaRegEye,
  FaRegBookmark,
  FaBookmark,
  FaHeart,
} from "react-icons/fa";
import { CiEdit, CiHeart } from "react-icons/ci";
import { HiMiniTrash } from "react-icons/hi2";
import { FiUpload } from "react-icons/fi";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";

import ModalReadMore from "../components/ModalReadMore";
import {
  useGetAllApprovedBlogsQuery,
  useAddBlogByAdminMutation,
  useUpdateBlogByAdminMutation,
  useDeleteBlogByAdminMutation,
} from "../redux/BlogApi";
import { IoMdNotificationsOutline } from "react-icons/io";
import { useSendNotificationMutation } from "../redux/AuthApi";



const imageHandler = () => {
  const input = document.createElement("input");
  input.setAttribute("type", "file");
  input.setAttribute("accept", "image/*");
  input.click();
  input.onchange = () => {
    const file = input.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        const base64Image = reader.result;
        const quill = window.quillRef;
        const range = quill.getEditorSelection();
        quill.getEditor().insertEmbed(range.index, "image", base64Image);
      };
      reader.readAsDataURL(file);
    }
  };
};


const quillModules = {
  toolbar: {
    container: [
      ["bold", "italic", "underline"],
      [{ list: "ordered" }, { list: "bullet" }],
      ["link", "image"],
      ["clean"],
    ],
    handlers: { image: imageHandler },
  },
};

const quillFormats = [
  "bold",
  "italic",
  "underline",
  "list",
  "bullet",
  "link",
  "image",
];

const AddBlogs = () => {
  const navigate = useNavigate();
  const { data, isLoading, isFetching, isError, refetch } =
    useGetAllApprovedBlogsQuery();

  const [blogs, setBlogs] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [modalMode, setModalMode] = useState("add");
  const [editingBlog, setEditingBlog] = useState(null);
  const [mainHeadline, setMainHeadline] = useState("");
  const [subHeadline, setSubHeadline] = useState("");
  const [description, setDescription] = useState("");
  const [imageFile, setImageFile] = useState(null);

  const [addBlog] = useAddBlogByAdminMutation();
  const [updateBlog] = useUpdateBlogByAdminMutation();
  const [deleteBlog] = useDeleteBlogByAdminMutation();
  const [sendNotification] = useSendNotificationMutation();
  const [showReadMore, setShowReadMore] = useState(false);
  const [currentBlog, setCurrentBlog] = useState(null);

  useEffect(() => {
    if (data?.success && Array.isArray(data.data)) {
      setBlogs([...data.data].reverse());
    } else {
      setBlogs([]);
    }
  }, [data]);

  const filteredBlogs = blogs.filter((n) =>
    n.MainHeadline?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const openAddModal = () => {
    setModalMode("add");
    setEditingBlog(null);
    setMainHeadline("");
    setSubHeadline("");
    setDescription("");
    setImageFile(null);
    setShowModal(true);
  };

  const openEditModal = (n) => {
    setModalMode("edit");
    setEditingBlog(n);
    setMainHeadline(n.MainHeadline);
    setSubHeadline(n.Subheadline);
    setDescription(n.Description);
    setImageFile(null);
    setShowModal(true);
  };
  const urlToFile = async (url, filename) => {
    const res = await fetch(url);
    const blob = await res.blob();
    return new File([blob], filename, { type: blob.type });
  };

  const handleModalSubmit = async (e) => {
    e.preventDefault();

    if (
      !mainHeadline ||
      !subHeadline ||
      !description ||
      (modalMode === "add" && !imageFile)
    ) {
      toast.error("Please fill all fields and upload image");
      return;
    }

    const formData = new FormData();
    formData.append("MainHeadline", mainHeadline);
    formData.append("Subheadline", subHeadline);
    formData.append("Description", description);
    if (imageFile) formData.append("image", imageFile);

    try {
      if (modalMode === "add") {
        const response = await addBlog(formData).unwrap();

        if (response?.data?._id) {
          toast.success("Blog added successfully");

          // 🔔 Send notification with blog _id
          await handleBellClick(response.data); // response.data contains _id, MainHeadline, Subheadline, image
        } else {
          toast.error("Invalid response from server");
          return;
        }
      } else {
        await updateBlog({ id: editingBlog._id, formData }).unwrap();
        toast.success("Blog updated successfully");
      }

      refetch();
      setShowModal(false);
    } catch (err) {
      // console.error("Submit Error:", err);
      toast.error("Failed operation");
    }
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


  const handleDelete = async (n) => {
    if (!window.confirm("Delete this blog?")) return;
    try {
      await deleteBlog(n._id).unwrap();
      toast.success("Blog deleted");
      refetch();
    } catch (err) {
      // console.error(err);
      toast.error("Failed to delete blog");
    }
  };

  return (
    <div className="font-tiro font-normal h-[calc(100vh-170px)] overflow-y-auto">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4 gap-3">
        <h2 className="text-lg font-normal whitespace-nowrap">
          Total Trending Blogs ({filteredBlogs.length})
        </h2>
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search by headline..."
          className="border px-4 py-2 rounded text-sm w-full sm:w-72"
        />
        <div className="flex gap-2 sm:flex-row sm:items-center">
          <button
            className="bg-[#0f1e36] text-white px-4 py-1 rounded"
            onClick={() => navigate("/blogrequest")}
          >
            Blog Request
          </button>
          <button
            className="bg-[#0f1e36] text-white px-4 py-1 rounded"
            onClick={openAddModal}
          >
            + Add Blog
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 bg-[#D9D9D92E] p-4">
        {(isLoading || isFetching) ? (
          <p className="col-span-full text-center text-blue-600">Loading blogs...</p>
        ) : isError ? (
          <p className="col-span-full text-center text-red-500">Failed to load blogs.</p>
        ) : filteredBlogs.length === 0 ? (
          <p className="col-span-full text-center text-gray-500">No blogs available.</p>
        ) : (
          filteredBlogs.map((n) => (
            <div key={n._id} className="p-4 rounded bg-white flex flex-col shadow-sm">
              <img src={n.image} alt={n.MainHeadline} className="w-full h-40 object-cover rounded mb-2" />
              <div className="text-xs text-gray-500 mb-1">
                Uploaded On {new Date(n.updatedAt).toLocaleDateString()}
              </div>
              <h3 className="text-lg line-clamp-2 flex-grow">{n.MainHeadline}</h3>
              <div className="flex justify-between items-center mt-2">
                <button className="text-[#E60023] text-sm underline" onClick={() => { setCurrentBlog(n); setShowReadMore(true); }}>Read More</button>
                <div className="flex space-x-2">
                  <button onClick={() => openEditModal(n)}><CiEdit /></button>
                  <button onClick={() => handleDelete(n)}><HiMiniTrash /></button>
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

                {/* 🔔 Notification Bell Icon */}
                <button
                  title="Send Notification"
                  onClick={() => handleBellClick(n)}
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
        <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">
          <div className="bg-white rounded-lg shadow-lg p-4 w-[700px] h-[500px] relative overflow-y-auto">
            <button onClick={() => setShowModal(false)} className="absolute top-2 right-2 text-xl">&times;</button>
            <form onSubmit={handleModalSubmit} className="space-y-4" encType="multipart/form-data">
              <input className="w-full border px-3 py-2" placeholder="Main Headline" value={mainHeadline} onChange={(e) => setMainHeadline(e.target.value)} />
              <input className="w-full border px-3 py-2" placeholder="Subheadline" value={subHeadline} onChange={(e) => setSubHeadline(e.target.value)} />
              <ReactQuill ref={(el) => { window.quillRef = el; }} theme="snow" value={description} onChange={setDescription} modules={quillModules} formats={quillFormats} placeholder="Write blog description..." className="h-[200px] overflow-auto" />
              <label className="flex flex-col items-center border p-4 cursor-pointer">
                <FiUpload className="text-xl mb-2" />Upload Image
                <input type="file" className="hidden" onChange={(e) => setImageFile(e.target.files[0])} />
              </label>
              <button className="bg-[#12294A] w-full text-white py-2">
                {modalMode === "edit" ? "Update Blog" : "Add Blog"}
              </button>
            </form>
          </div>
        </div>
      )}

      {showReadMore && currentBlog && (
        <ModalReadMore news={currentBlog} onClose={() => setShowReadMore(false)} />
      )}
    </div>
  );
};

export default AddBlogs; 