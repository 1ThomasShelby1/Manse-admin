import { useEffect, useState } from "react";
import { CiEdit } from "react-icons/ci";
import { HiMiniTrash } from "react-icons/hi2";
import { FiUpload } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import ModalReadMore from "../components/ModalReadMore";
import {
  useAddBlogByAdminMutation,
  useGetAllApprovedBlogsQuery,
  useDeleteBlogByAdminMutation,
  useUpdateBlogByAdminMutation,
} from "../redux/BlogApi";
import toast from "react-hot-toast";

import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";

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
  const { data: blogResponse, isLoading, error } = useGetAllApprovedBlogsQuery();

  const [blogs, setBlogs] = useState([]);
  useEffect(() => {
    if (Array.isArray(blogResponse?.data)) {
      setBlogs(blogResponse.data);
    }
  }, [blogResponse]);

  const [searchTerm, setSearchTerm] = useState("");
  const filteredBlogs = blogs.filter((blog) =>
    blog.MainHeadline.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const [showModal, setShowModal] = useState(false);
  const [mainHeadline, setMainHeadline] = useState("");
  const [subHeadline, setSubHeadline] = useState("");
  const [description, setDescription] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [addBlogByAdmin, { isLoading: isUploading }] = useAddBlogByAdminMutation();

  const [showReadMore, setShowReadMore] = useState(false);
  const [currentBlog, setCurrentBlog] = useState(null);

  const [deleteBlogByAdmin] = useDeleteBlogByAdminMutation();

  const [updateModalVisible, setUpdateModalVisible] = useState(false);
  const [updateMainHeadline, setUpdateMainHeadline] = useState("");
  const [updateSubHeadline, setUpdateSubHeadline] = useState("");
  const [updateDescription, setUpdateDescription] = useState("");
  const [updateImageFile, setUpdateImageFile] = useState(null);
  const [selectedBlogId, setSelectedBlogId] = useState(null);
  const [updateBlogByAdmin, { isLoading: isUpdating }] = useUpdateBlogByAdminMutation();

  const handleAddBlog = async (e) => {
    e.preventDefault();
    if (!mainHeadline || !subHeadline || !description || !imageFile) {
      return toast.error("Please fill all fields and upload an image.");
    }

    const formData = new FormData();
    formData.append("image", imageFile);
    formData.append("MainHeadline", mainHeadline);
    formData.append("Subheadline", subHeadline);
    formData.append("Description", description);

    try {
      const newBlog = await addBlogByAdmin(formData).unwrap();
      setShowModal(false);
      setMainHeadline("");
      setSubHeadline("");
      setDescription("");
      setImageFile(null);
      setBlogs((prev) => [newBlog.data, ...prev]);
      toast.success("Blog added successfully!");
    } catch (error) {
      console.error(error);
      toast.error("Failed to add blog");
    }
  };

  const handleDeleteBlog = async (id) => {
    if (window.confirm("Delete this blog?")) {
      try {
        await deleteBlogByAdmin(id).unwrap();
        setBlogs((prev) => prev.filter((b) => b._id !== id));
        toast.success("Blog deleted");
      } catch (error) {
        console.error(error);
        toast.error("Failed to delete blog");
      }
    }
  };

  const handleEditBlog = (blog) => {
    setSelectedBlogId(blog._id);
    setUpdateMainHeadline(blog.MainHeadline);
    setUpdateSubHeadline(blog.Subheadline);
    setUpdateDescription(blog.Description);
    setUpdateImageFile(null);
    setUpdateModalVisible(true);
  };

  const handleUpdateBlog = async (e) => {
    e.preventDefault();
    if (!updateMainHeadline || !updateSubHeadline || !updateDescription) {
      return toast.error("Please fill all fields.");
    }

    const formData = new FormData();
    formData.append("MainHeadline", updateMainHeadline);
    formData.append("Subheadline", updateSubHeadline);
    formData.append("Description", updateDescription);
    if (updateImageFile) formData.append("image", updateImageFile);

    try {
      const updated = await updateBlogByAdmin({ id: selectedBlogId, formData }).unwrap();
      setBlogs((prev) => prev.map((b) => (b._id === selectedBlogId ? updated.data : b)));
      setUpdateModalVisible(false);
      toast.success("Blog updated!");
    } catch (error) {
      console.error(error);
      toast.error("Failed to update blog");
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
            onClick={() => setShowModal(true)}
          >
            + Add Blog
          </button>
        </div>
      </div>

      <div className="flex flex-col bg-[#D9D9D92E] p-2">
        <div className="flex-1 ">
          {isLoading ? (
            <p className="text-center text-blue-600">Loading blogs...</p>
          ) : error ? (
            <p className="text-center text-red-500">Failed to load blogs.</p>
          ) : filteredBlogs.length === 0 ? (
            <p className="text-center text-gray-500">No blogs available.</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...filteredBlogs].reverse().map((n) => (
                <div key={n._id} className="p-4 rounded bg-white flex flex-col gap-2 shadow-sm">
                  <img src={n.image} alt={n.MainHeadline} className="w-full h-40 object-cover rounded" />
                  <p className="text-xs text-gray-500">Uploaded On {new Date(n.updatedAt).toLocaleDateString()}</p>
                  <h2 className="text-lg break-normal flex-grow line-clamp-2">{n.MainHeadline}</h2>
                  <div className="flex justify-between items-center">
                    <button className="text-[#E60023] text-sm underline whitespace-nowrap" onClick={() => { setCurrentBlog(n); setShowReadMore(true); }}>Read More</button>
                    <div className="flex space-x-2">
                      <button className="text-[#12294A]" onClick={() => handleEditBlog(n)}><CiEdit /></button>
                      <button className="text-[#E60023]" onClick={() => handleDeleteBlog(n._id)}><HiMiniTrash /></button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {showModal && (
          <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">
            <div className="bg-white rounded-lg shadow-lg p-4 w-[700px] h-[500px] relative overflow-y-auto">
              <button onClick={() => setShowModal(false)} className="absolute top-2 right-2 text-xl">&times;</button>
              <form onSubmit={handleAddBlog} className="space-y-4" encType="multipart/form-data">
                <input className="w-full border px-3 py-2" placeholder="Main Headline" value={mainHeadline} onChange={(e) => setMainHeadline(e.target.value)} />
                <input className="w-full border px-3 py-2" placeholder="Subheadline" value={subHeadline} onChange={(e) => setSubHeadline(e.target.value)} />
                <ReactQuill
                  ref={(el) => { window.quillRef = el; }}
                  theme="snow"
                  value={description}
                  onChange={setDescription}
                  modules={quillModules}
                  formats={quillFormats}
                  placeholder="Write blog description..."
                  className="h-[200px] overflow-auto"
                />
                <label className="flex flex-col items-center border p-4 cursor-pointer">
                  <FiUpload className="text-xl mb-2" />Upload Image
                  <input type="file" className="hidden" onChange={(e) => setImageFile(e.target.files[0])} />
                </label>
                <button disabled={isUploading} className="bg-[#12294A] w-full text-white py-2">
                  {isUploading ? "Uploading..." : "Add Blog"}
                </button>
              </form>
            </div>
          </div>
        )}

        {updateModalVisible && (
          <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">
            <div className="bg-white rounded-lg shadow-lg p-4 w-[700px] h-[500px] relative overflow-y-auto">
              <button onClick={() => setUpdateModalVisible(false)} className="absolute top-2 right-2 text-xl">&times;</button>
              <form onSubmit={handleUpdateBlog} className="space-y-4" encType="multipart/form-data">
                <input className="w-full border px-3 py-2" value={updateMainHeadline} onChange={(e) => setUpdateMainHeadline(e.target.value)} placeholder="Main Headline" />
                <input className="w-full border px-3 py-2" value={updateSubHeadline} onChange={(e) => setUpdateSubHeadline(e.target.value)} placeholder="Subheadline" />
                <ReactQuill
                  ref={(el) => { window.quillRef = el; }}
                  theme="snow"
                  value={updateDescription}
                  onChange={setUpdateDescription}
                  modules={quillModules}
                  formats={quillFormats}
                  placeholder="Edit blog description..."
                  className="h-[200px] overflow-auto"
                />
                <label className="flex flex-col items-center border p-4 cursor-pointer">
                  <FiUpload className="text-xl mb-2" />Upload new image
                  <input type="file" className="hidden" onChange={(e) => setUpdateImageFile(e.target.files[0])} />
                </label>
                <button disabled={isUpdating} className="bg-[#12294A] w-full text-white py-2">
                  {isUpdating ? "Updating..." : "Update Blog"}
                </button>
              </form>
            </div>
          </div>
        )}

        {showReadMore && currentBlog && (
          <ModalReadMore news={currentBlog} onClose={() => setShowReadMore(false)} />
        )}
      </div>
    </div>
  );
};

export default AddBlogs;
