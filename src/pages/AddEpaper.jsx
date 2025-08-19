import React, { useState } from "react";
import { FaFilePdf } from "react-icons/fa";
import { BsTrashFill } from "react-icons/bs";
import { FiUpload, FiX } from "react-icons/fi";
import {
  useGetAllEPdfsQuery,
  useAddEPdfMutation,
  useDeleteEPdfMutation,
} from "../redux/AddEPdfAPI";
import toast from "react-hot-toast";

const AddEpaper = () => {
  const [showModal, setShowModal] = useState(false);
  const [pdfFile, setPdfFile] = useState(null);
  const [date, setDate] = useState("");
  const [searchDate, setSearchDate] = useState("");

  const { data, isLoading: isFetching, refetch } = useGetAllEPdfsQuery();
  const [addEPdf, { isLoading: isUploading }] = useAddEPdfMutation();
  const [deleteEPdf] = useDeleteEPdfMutation();

  const epapers = data?.data || [];

  const handleFileChange = (e) => {
    setPdfFile(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!pdfFile || !date) {
      toast.error("Please upload a PDF and select a date");
      return;
    }

    const formData = new FormData();
    formData.append("image", pdfFile);
    formData.append("date", date);

    try {
      await addEPdf(formData).unwrap();
      toast.success("E-paper added successfully!");
      setPdfFile(null);
      setDate("");
      setShowModal(false);
      refetch();
    } catch (error) {
      // console.error(error);
      toast.error("Failed to add E-paper");
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this E-paper?")) {
      try {
        await deleteEPdf(id).unwrap();
        toast.success("E-paper deleted!");
        refetch();
      } catch (error) {
        // console.error(error);
        toast.error("Delete failed");
      }
    }
  };

  // ✅ Filtered e-papers by selected search date
  const filteredList = epapers
    .slice()
    .reverse()
    .filter((item) => {
      if (!searchDate) return true;
      const itemDate = item.createdAt?.slice(0, 10);
      return itemDate === searchDate;
    });

  return (
    <div className="flex flex-col w-full max-h-[calc(100vh-150px)] overflow-y-auto bg-white font-tiro">
      {/* Header */}
      <div className="flex justify-between items-center px-4 py-2">
        <input
          type="date"
          value={searchDate}
          onChange={(e) => setSearchDate(e.target.value)}
          className="border border-gray-300 rounded px-3 py-2 text-sm"
          placeholder="Search by date"
        />
        <button
          className="bg-[#0f1e36] text-white px-4 py-2 rounded"
          onClick={() => setShowModal(true)}
        >
          + Add E-Paper
        </button>
      </div>

      {/* Modal */}
      {showModal && (
        <>
          <div
            className="fixed inset-0 bg-black bg-opacity-50 z-40"
            onClick={() => setShowModal(false)}
          />
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
            <form
              onSubmit={handleSubmit}
              className="bg-white rounded-lg p-6 w-[500px] h-[300px] shadow-lg relative"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close */}
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="absolute top-2 right-2 text-gray-500 hover:text-red-600"
              >
                <FiX className="text-xl" />
              </button>

              {/* Upload PDF */}
              <label
                htmlFor="pdf-upload"
                className="w-full h-24 border border-[#12294A] rounded-lg flex flex-col items-center justify-center cursor-pointer text-gray-400 hover:bg-gray-50 transition"
              >
                <FiUpload className="text-xl mb-2 text-[#0000006B]" />
                <span className="text-base font-normal text-[#0000006B]">Upload PDF</span>
                <input
                  id="pdf-upload"
                  type="file"
                  accept="application/pdf"
                  className="hidden"
                  onChange={handleFileChange}
                />
              </label>

              {/* Date */}
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="mt-3 w-full text-base font-normal px-2 py-2 border border-[#12294A] rounded-md text-[#0000006B]"
              />

              {/* Submit */}
              <button
                type="submit"
                disabled={isUploading}
                className="bg-[#0f1e36] text-white font-normal px-4 py-2 rounded mt-4 w-full"
              >
                {isUploading ? "Uploading..." : "+ Add E-Paper"}
              </button>
            </form>
          </div>
        </>
      )}

      {/* E-Paper List */}
      <div className="p-2 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-8 overflow-y-auto">
        {isFetching ? (
          <p className="text-center text-blue-600 col-span-full">Loading E-papers...</p>
        ) : filteredList.length === 0 ? (
          <p className="text-center text-gray-500 col-span-full">No E-papers found for selected date.</p>
        ) : (
          filteredList.map((item) => (
            <div
              key={item._id}
              className="flex flex-col items-center space-y-2 bg-[#f7f7f7] p-4 rounded shadow"
            >
              <a
                href={item.image}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:scale-105 transition-transform"
              >
                <FaFilePdf className="text-[#EF5350] text-[120px]" />
              </a>
              <p className="text-sm text-black">Date: {item.createdAt?.slice(0, 10)}</p>
              <BsTrashFill
                className="text-[#E60023] cursor-pointer"
                onClick={() => handleDelete(item._id)}
              />
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default AddEpaper;
