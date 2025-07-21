import React, { useEffect, useState } from "react";
import { FaTrash, FaEdit } from "react-icons/fa";
import { Link } from "react-router-dom";
import {
  useAddCategoryMutation,
  useGetAllCategoryQuery,
  useDeleteCategoryMutation,
  useUpdateCategoryMutation,
} from "../redux/AuthApi";
import toast from "react-hot-toast";

const AddCategory = () => {
  const { data, isLoading: isFetching, refetch } = useGetAllCategoryQuery();
  const [addCategory, { isLoading: adding }] = useAddCategoryMutation();
  const [updateCategory, { isLoading: updating }] = useUpdateCategoryMutation();
  const [deleteCategory] = useDeleteCategoryMutation();

  const [categories, setCategories] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [mode, setMode] = useState("add");
  const [selectedId, setSelectedId] = useState(null);
  const [name, setName] = useState("");
  const [iconFile, setIconFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");

  useEffect(() => {
    if (data && Array.isArray(data)) {
      setCategories(
        data.map((cat) => ({
          id: cat._id,
          title: cat.name,
          icon: cat.image,
        }))
      );
    }
  }, [data]);

  const openAdd = () => {
    setMode("add");
    setSelectedId(null);
    setName("");
    setIconFile(null);
    setPreviewUrl("");
    setShowForm(true);
  };

  const openEdit = (cat) => {
    setMode("edit");
    setSelectedId(cat.id);
    setName(cat.title);
    setPreviewUrl(cat.icon);
    setIconFile(null);
    setShowForm(true);
  };

  const closeForm = () => {
    setShowForm(false);
    setName("");
    setIconFile(null);
    setPreviewUrl("");
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setIconFile(file);
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  const handleSave = async () => {
    if (!name) return toast.error("Name is required");

    const formData = new FormData();
    formData.append("name", name);
    if (iconFile) formData.append("image", iconFile);

    try {
      if (mode === "add") {
        const newCategory = await addCategory(formData).unwrap();
        toast.success("Category added");
        setCategories((prev) => [
          {
            id: newCategory._id,
            title: newCategory.name,
            icon: newCategory.image,
          },
          ...prev,
        ]);
      } else {
        await updateCategory({ id: selectedId, formData }).unwrap();
        toast.success("Category updated");
        refetch();
      }
      closeForm();
    } catch {
      toast.error("Operation failed");
    }
  };

  const handleDelete = async (id, e) => {
    e.preventDefault();
    if (!window.confirm("Delete category?")) return;
    try {
      await deleteCategory(id).unwrap();
      toast.success("Deleted");
      refetch();
    } catch {
      toast.error("Delete failed");
    }
  };

  const filteredCategories = categories.filter((cat) =>
    cat.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="font-tiro">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 m-2">
        <input
          type="text"
          placeholder="Search by name..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="border px-4 py-2 rounded w-full sm:w-64 text-sm"
        />
        <button
          onClick={openAdd}
          className="bg-[#0f1e36] text-white rounded px-4 py-2"
        >
          + Add Category
        </button>
      </div>

      <div className="bg-[#D9D9D980] p-4 rounded shadow h-[calc(100vh-210px)] overflow-y-auto">
        {isFetching ? (
          <p className="text-center text-blue-500">Loading...</p>
        ) : filteredCategories.length === 0 ? (
          <p className="text-center text-gray-500">No matching categories.</p>
        ) : (
          <div className="grid grid-cols-3 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {filteredCategories.map((cat) => (
              <Link
                to={`/category/${cat.id}`}
                key={cat.id}
                className="relative bg-white rounded shadow aspect-square flex flex-col items-center justify-center p-4 hover:bg-gray-100"
              >
                <div className="absolute top-2 right-2 flex space-x-1">
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      openEdit(cat);
                    }}
                    className="bg-blue-500 p-1 rounded text-white"
                  >
                    <FaEdit size={12} />
                  </button>
                  <button
                    onClick={(e) => handleDelete(cat.id, e)}
                    className="bg-red-600 p-1 rounded text-white"
                  >
                    <FaTrash size={12} />
                  </button>
                </div>
                <div className="w-20 h-20 m-4 flex items-center justify-center">
                  <img
                    src={cat.icon}
                    alt="icon"
                    className="w-full h-full object-contain"
                  />
                </div>
                <p className="text-lg font-medium text-center">{cat.title}</p>
              </Link>
            ))}
          </div>
        )}
      </div>

      {showForm && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/40 p-4">
          <div className="bg-white p-6 rounded shadow w-[500px] h-[400px] relative">
            <button
              onClick={closeForm}
              className="absolute top-2 right-2 text-red-600"
            >
              ✕
            </button>
            <h3 className="text-xl font-semibold mb-4">
              {mode === "add" ? "Add Category" : "Edit Category"}
            </h3>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Category Name"
              className="w-full border px-3 py-2 rounded mb-4"
            />
            <label className="block border rounded p-4 text-center mb-4 cursor-pointer">
              {previewUrl ? (
                <div className="w-full h-40 flex items-center justify-center overflow-hidden">
                  <img
                    src={previewUrl}
                    alt="preview"
                    className="max-h-full max-w-full object-contain rounded-full"
                  />
                </div>
              ) : (
                "Upload Icon"
              )}
              <input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
              />
            </label>
            <button
              onClick={handleSave}
              disabled={adding || updating}
              className="w-full bg-[#0f1e36] text-white py-2 rounded"
            >
              {adding || updating
                ? "Saving..."
                : mode === "add"
                ? "Add Category"
                : "Save Changes"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AddCategory;
