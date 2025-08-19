import React, { useState } from "react";
import { HiMiniTrash } from "react-icons/hi2";
import { FiEdit } from "react-icons/fi";
import { IoClose } from "react-icons/io5";
import {
  useAddSubCategoryMutation,
  useGetAllCategoryQuery,
  useGetAllSubCategoryQuery,
  useDeleteAllSubjectsMutation,
  useUpdateSubCategoryMutation,
} from "../redux/AuthApi";
import toast from "react-hot-toast";

const AllSubjects = () => {
  const { data: subCategoryData, isLoading: loadingSubcats, refetch } = useGetAllSubCategoryQuery();
  const { data: categoryData } = useGetAllCategoryQuery();

  const [addSubCategory, { isLoading }] = useAddSubCategoryMutation();
  const [deleteSubCategory] = useDeleteAllSubjectsMutation();
  const [updateSubCategory] = useUpdateSubCategoryMutation();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedCategoryId, setSelectedCategoryId] = useState("");
  const [subjectName, setSubjectName] = useState("");
  const [editMode, setEditMode] = useState(false);
  const [editSubjectId, setEditSubjectId] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  const handleAddOrUpdateSubject = async (e) => {
    e.preventDefault();
    if (!selectedCategoryId || !subjectName.trim()) {
      toast.error("Please select a category and enter subject name.");
      return;
    }

    const payload = {
      subcategoryName: subjectName,
      serviceId: selectedCategoryId,
      date: new Date().toISOString(),
    };

    try {
      if (editMode) {
        await updateSubCategory({ id: editSubjectId, name: subjectName }).unwrap();
      } else {
        await addSubCategory(payload).unwrap();
        toast.success("Subject added successfully");
      }

      setSelectedCategoryId("");
      setSubjectName("");
      setEditMode(false);
      setEditSubjectId(null);
      setIsModalOpen(false);
      refetch();
    } catch (error) {
      // console.error("Failed to submit subject:", error);
      toast.error("Failed to submit subject");
    }
  };

  const handleDeleteSubject = async (subCatId) => {
    if (!window.confirm("Are you sure you want to delete this subject?")) return;

    try {
      await deleteSubCategory(subCatId).unwrap();
      toast.success("Subject deleted");
      refetch();
    } catch (error) {
      // console.error("Delete failed:", error);
      toast.error("Failed to delete subject");
    }
  };

  const handleEditClick = (subject) => {
    setIsModalOpen(true);
    setEditMode(true);
    setEditSubjectId(subject._id);
    setSubjectName(subject.name);
    setSelectedCategoryId(subject.service?._id || "");
  };

  const filteredSubjects = subCategoryData?.subcategories?.filter((subject) =>
    subject.name.toLowerCase().includes(searchTerm.toLowerCase())
  ) || [];

  return (
    <div className="font-tiro font-normal">
      {/* Header with count, search bar and button */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center m-2 space-y-2 sm:space-y-0 sm:space-x-4">
        <h2 className="text-lg font-medium">
          Total Subjects ({filteredSubjects.length})
        </h2>

        <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-2 sm:space-y-0 sm:space-x-2 w-full sm:w-auto">
          <input
            type="text"
            placeholder="Search subjects..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="px-3 py-2 border rounded w-full sm:w-64 text-sm"
          />
          <button
            onClick={() => {
              setEditMode(false);
              setEditSubjectId(null);
              setSelectedCategoryId("");
              setSubjectName("");
              setIsModalOpen(true);
            }}
            className="bg-[#12294A] text-white text-sm px-4 py-2 rounded w-full sm:w-auto"
          >
            + Add Subject
          </button>
        </div>
      </div>

      {/* Subjects Grid */}
      <div className="bg-[#D9D9D92E] p-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-6 gap-4 h-[calc(100vh-230px)] overflow-y-auto">
        {loadingSubcats ? (
          <p className="text-center col-span-full">Loading subjects...</p>
        ) : filteredSubjects.length === 0 ? (
          <p className="text-center col-span-full">No subjects found.</p>
        ) : (
          filteredSubjects
            .slice()
            .reverse()
            .map((subject) => (
              <div key={subject._id} className="flex flex-col items-center">
                <div className="bg-[#FFFFFF9E] w-full text-center py-4 shadow-sm rounded">
                  <span className="text-[#E60023] font-normal text-lg break-words">
                    {subject.name}
                  </span>
                </div>
                <div className="flex gap-2 mt-2">
                  <button className="text-blue-600" onClick={() => handleEditClick(subject)}>
                    <FiEdit />
                  </button>
                  <button className="text-[#E60023]" onClick={() => handleDeleteSubject(subject._id)}>
                    <HiMiniTrash />
                  </button>
                </div>
              </div>
            ))
        )}
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black opacity-30"></div>

          <div className="relative bg-white p-6 rounded-md shadow-lg h-[calc(100vh-270px)] z-10 font-tiro text-sm text-[#0000006B] w-[90%] max-w-sm">
            <button
              className="absolute top-2 right-2 text-gray-500 hover:text-black"
              onClick={() => {
                setIsModalOpen(false);
                setEditMode(false);
                setEditSubjectId(null);
                setSubjectName("");
              }}
            >
              <IoClose size={20} />
            </button>

            <form onSubmit={handleAddOrUpdateSubject} className="grid gap-7 mt-6">
              <select
                value={selectedCategoryId}
                onChange={(e) => setSelectedCategoryId(e.target.value)}
                className="w-full border rounded-md px-3 py-3 outline-none focus:ring-2 focus:ring-blue-500 border-gray-300"
              >
                <option value="">Select Category</option>
                {categoryData?.map((cat) => (
                  <option key={cat._id} value={cat._id}>
                    {cat.name}
                  </option>
                ))}
              </select>

              <input
                type="text"
                value={subjectName}
                onChange={(e) => setSubjectName(e.target.value)}
                placeholder="Enter Subject Name"
                className="w-full border rounded-md px-3 py-3 outline-none focus:ring-2 focus:ring-blue-500 border-gray-300"
              />

              <div className="flex justify-center mt-2">
                <button
                  type="submit"
                  disabled={isLoading}
                  className="bg-[#12294A] text-white px-4 py-2 rounded-md hover:bg-blue-800 transition duration-200"
                >
                  {isLoading ? "Saving..." : editMode ? "Update Subject" : "+ Add Subjects"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AllSubjects;
