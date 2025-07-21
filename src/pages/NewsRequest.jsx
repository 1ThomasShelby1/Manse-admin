import React, { useState } from 'react';
import { FaCheckCircle, FaTimesCircle } from 'react-icons/fa';
import { FiEdit2 } from 'react-icons/fi';
import { toast } from 'react-hot-toast';
import ModalReadMore from '../components/ModalReadMore';
import {
  useGetAllNewsRequestsQuery,
  useUpdateNewsStatusMutation,
} from '../redux/NewsApi';
import { useUpdateHeadlineMutation } from '../redux/AuthApi';

const NewsRequest = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedNews, setSelectedNews] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [imageModal, setImageModal] = useState({ isOpen: false, imageUrl: '' });
  const [searchTerm, setSearchTerm] = useState('');

  const { data, isLoading, error, refetch } = useGetAllNewsRequestsQuery();
  const [updateNewsStatus] = useUpdateNewsStatusMutation();
  const [updateHeadline] = useUpdateHeadlineMutation();

  const allProducts = Array.isArray(data?.subcategories)
    ? data.subcategories.flatMap((sub) =>
        Array.isArray(sub.products)
          ? sub.products.map((p) => ({
              ...p,
              subcategoryName: sub.name,
            }))
          : []
      )
    : [];

  const filteredProducts = allProducts.filter((item) =>
    item?.reporter?.ReporterName?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const openModal = (item, editMode = false) => {
    setSelectedNews(item);
    setIsEditing(editMode);
    setIsModalOpen(true);
  };

  const openImageModal = (url) => setImageModal({ isOpen: true, imageUrl: url });
  const closeImageModal = () => setImageModal({ isOpen: false, imageUrl: '' });

  const handleStatusUpdate = async (id, status) => {
    try {
      await updateNewsStatus({ id, status }).unwrap();
      toast.success(`News ${status} successfully`);
      refetch();
    } catch (err) {
      console.error(`Failed to ${status} news:`, err);
      toast.error(`Failed to ${status} news`);
    }
  };

  const handleSaveEdit = async (updatedFields) => {
    try {
      await updateHeadline({ id: selectedNews._id, formData: updatedFields }).unwrap();
      toast.success('News updated successfully');
      setIsModalOpen(false);
      refetch();
    } catch (err) {
      console.error(err);
      toast.error('Failed to update news');
    }
  };

  return (
    <div className="font-tiro max-w-screen-xl px-2 py-3">
      <div className="max-w-md mx-auto mb-4">
        <input
          type="text"
          placeholder="Search req by name..."
          className="w-full px-4 py-2 border border-gray-300 rounded-md text-sm"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {isLoading && (
        <div className="text-center py-10 text-gray-500 text-sm">Loading news requests...</div>
      )}

      {error && (
        <div className="text-center text-red-600 font-medium py-4">
          Failed to load news requests.
        </div>
      )}

      {!isLoading && filteredProducts.length === 0 && (
        <div className="text-center py-10 text-gray-500 text-sm">No news found</div>
      )}

      {!isLoading && filteredProducts.length > 0 && (
        <>
          {/* Mobile View */}
          <div className="flex flex-col space-y-4 md:hidden">
            {filteredProducts.map((item, idx) => (
              <div
                key={item._id || idx}
                className={`border rounded-lg p-4 ${idx % 2 === 0 ? 'bg-white' : 'bg-gray-100'}`}
              >
                <p><strong>Subcategory:</strong> {item.subcategoryName || 'N/A'}</p>
                <p><strong>Main Headline:</strong> {item.MainHeadline || 'N/A'}</p>
                <p className="text-blue-600 cursor-pointer hover:underline mt-1" onClick={() => openModal(item)}>
                  View News
                </p>
                {item.reporter?.AadharCardImage && (
                  <p className="text-blue-600 cursor-pointer hover:underline mt-1" onClick={() => openImageModal(item.reporter.AadharCardImage)}>
                    View Aadhaar
                  </p>
                )}
                <div className="flex items-center gap-4 mt-2">
                  <FaCheckCircle className="text-green-600 text-xl cursor-pointer" title="Approve" onClick={() => handleStatusUpdate(item._id, 'approved')} />
                  <FaTimesCircle className="text-[#E60023] text-xl cursor-pointer" title="Reject" onClick={() => handleStatusUpdate(item._id, 'rejected')} />
                  <FiEdit2 className="text-[#0f1e36] text-xl cursor-pointer" title="Edit" onClick={() => openModal(item, true)} />
                </div>
              </div>
            ))}
          </div>

          {/* Desktop Table */}
          <div className="hidden md:block overflow-x-auto mt-6">
            <div className="h-[calc(100vh-280px)] overflow-y-auto">
              <table className="w-full border text-sm min-w-[800px]">
                <thead className="bg-[#0c2340] text-white sticky top-0 z-10">
                  <tr>
                    <th className="px-3 py-2 text-left">Reporter Name</th>
                    <th className="px-3 py-2 text-left">Contact No</th>
                    <th className="px-3 py-2 text-left">Upload Date</th>
                    <th className="px-3 py-2 text-left">News</th>
                    <th className="px-3 py-2 text-left">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredProducts.map((item, idx) => (
                    <tr key={item._id || idx} className={idx % 2 === 0 ? 'bg-white' : 'bg-gray-100'}>
                      <td
                        onClick={() => item.reporter?.ReporterProfile && openImageModal(item.reporter.ReporterProfile)}
                        className="px-3 py-3 whitespace-nowrap text-blue-700 cursor-pointer hover:underline"
                      >
                        {item.reporter?.ReporterName || 'N/A'}
                      </td>
                      <td className="px-3 py-3 whitespace-nowrap">{item.reporter?.contactNo || 'N/A'}</td>
                      <td className="px-3 py-3 whitespace-nowrap">{new Date(item.date).toLocaleDateString()}</td>
                      <td className="px-3 py-3 whitespace-nowrap">
                        <div className="flex flex-col gap-1">
                          <button className="text-blue-600 underline hover:text-blue-800 text-left" onClick={() => openModal(item)}>
                            View News
                          </button>
                          {item.reporter?.AadharCardImage && (
                            <button className="text-blue-600 underline hover:text-blue-800 text-left" onClick={() => openImageModal(item.reporter.AadharCardImage)}>
                              View Aadhaar
                            </button>
                          )}
                        </div>
                      </td>
                      <td className="px-3 py-3 whitespace-nowrap">
                        <div className="flex items-center gap-2">
                          <FaCheckCircle
                            className="text-green-600 text-xl cursor-pointer"
                            title="Approve"
                            onClick={() => handleStatusUpdate(item._id, 'approved')}
                          />
                          <FaTimesCircle
                            className="text-[#E60023] text-xl cursor-pointer"
                            title="Reject"
                            onClick={() => handleStatusUpdate(item._id, 'rejected')}
                          />
                          <FiEdit2
                            className="text-[#0f1e36] text-xl cursor-pointer"
                            title="Edit"
                            onClick={() => openModal(item, true)}
                          />
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}

      {/* Modals */}
      {isModalOpen && selectedNews && (
        <ModalReadMore
          news={selectedNews}
          onClose={() => setIsModalOpen(false)}
          editable={isEditing}
          onSave={handleSaveEdit}
        />
      )}

      {imageModal.isOpen && (
        <>
          <div className="fixed inset-0 bg-black/60 z-40" onClick={closeImageModal}></div>
          <div className="fixed inset-0 z-50 flex items-center justify-center">
            <img
              src={imageModal.imageUrl}
              alt="Document"
              className="max-w-[90%] max-h-[90%] rounded shadow-lg"
              onClick={closeImageModal}
            />
          </div>
        </>
      )}
    </div>
  );
};

export default NewsRequest;
