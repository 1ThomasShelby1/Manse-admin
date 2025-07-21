import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  FaBookmark,
  FaEye,
  FaHeart,
  FaRegBookmark,
  FaRegEye,
  FaTrashAlt,
} from 'react-icons/fa';
import paperIcon from '/newspaper.png';
import {
  useGetSubCategoriesByCategoryIdQuery,
  useDeleteSubCategoryMutation,
} from '../redux/AuthApi';
import ModalReadMore from '../components/ModalReadMore';
import { CiHeart } from 'react-icons/ci';
import toast from 'react-hot-toast';

const Categories = () => {
  const navigate = useNavigate();
  const { id: categoryId } = useParams();

  const { data, isLoading, isError } =
    useGetSubCategoriesByCategoryIdQuery(categoryId);
  const [deleteSubCategory] = useDeleteSubCategoryMutation();

  const [selectedSubjectId, setSelectedSubjectId] = useState(null);
  const [isReadMoreOpen, setIsReadMoreOpen] = useState(false);
  const [selectedNews, setSelectedNews] = useState(null);

  const filteredSubjects = data?.product?.subcategories || [];

  // Auto‑select the first subject
  useEffect(() => {
    if (filteredSubjects.length > 0 && !selectedSubjectId) {
      setSelectedSubjectId(filteredSubjects[0]._id);
    }
  }, [filteredSubjects, selectedSubjectId]);

  const filteredProducts =
    filteredSubjects.find((sub) => sub._id === selectedSubjectId)
      ?.products || [];

  const handleDelete = async (productId) => {
    try {
      await deleteSubCategory(productId).unwrap();
      toast.success('🗑️ News deleted');
      window.location.reload();
    } catch (err) {
      console.error('Delete failed:', err);
      toast.error('❌ Failed to delete');
    }
  };

  const handleReadMore = (news) => {
    setSelectedNews(news);
    setIsReadMoreOpen(true);
  };

  return (
    <div className="font-tiro p-2 sm:p-4">
      {/* Loading */}
      {isLoading && (
        <div className="text-center text-gray-600">Loading news...</div>
      )}
      {isError && (
        <div className="text-center text-red-600">No Data Available</div>
      )}

      {/* Content */}
      {!isLoading && !isError && (
        <>
          {/* Heading */}
          <div className="flex items-center gap-2 mb-4">
            <img src={paperIcon} alt="E-paper icon" className="w-6 h-6" />
            <h1 className="text-xl font-normal">
              {data?.product?.service?.name || 'News'}
            </h1>
          </div>

          {/* Layout Container */}
          <div className="w-full max-w-7xl bg-[#D9D9D92E] border rounded shadow flex flex-col lg:flex-row overflow-hidden h-[360px]">
            {/* Sidebar */}
            <div className="bg-[#061841] text-white w-full sm:w-1/2 lg:w-[180px] overflow-y-auto">
              {filteredSubjects.map((subject) => (
                <div
                  key={subject._id}
                  onClick={() => setSelectedSubjectId(subject._id)}
                  className={`p-3 cursor-pointer font-normal transition ${
                    selectedSubjectId === subject._id
                      ? 'bg-[#E60023]'
                      : 'hover:bg-[#0d2b5a]'
                  }`}
                >
                  {subject.name}
                </div>
              ))}
            </div>

            {/* News Grid */}
            <div className="flex-1 p-4 overflow-y-auto">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {filteredProducts.length > 0 ? (
                  filteredProducts.map((card) => (
                    <div
                      key={card._id}
                      className="bg-white border rounded p-3 flex gap-3 h-[130px] shadow-sm"
                    >
                      <img
                        src={card.image}
                        alt={card.Subheadline}
                        className="w-24 h-20 sm:w-32 sm:h-24 object-cover rounded"
                      />

                      <div className="flex flex-col justify-between w-full">
                        <div>
                          <p className="text-xs text-[#0000006B]">
                            Uploaded on{' '}
                            {new Date(card.date).toLocaleDateString('en-GB', {
                              day: '2-digit',
                              month: 'short',
                              year: 'numeric',
                            })}
                          </p>
                          <h3
                            className="text-sm font-medium mt-1 line-clamp-2"
                            title={card.Subheadline}
                          >
                            {card.Subheadline}
                          </h3>
                          <button
                            onClick={() => handleReadMore(card)}
                            className="text-sm text-[#E60023] mt-1"
                          >
                            Read More
                          </button>
                        </div>

                        {/* Footer Actions */}
                        <div className="flex justify-between items-center text-xs text-[#0000006B]">
                          <div className="flex items-center gap-3">
                            <span className="flex items-center">
                              <FaRegEye className="mr-1" />
                              {card.ViewBy?.length || 0}
                            </span>
                            <span className="flex items-center">
                              {card.LikeBy?.length > 0 ? (
                                <FaHeart className="mr-1 text-red-600" />
                              ) : (
                                <CiHeart className="mr-1" />
                              )}
                              {card.LikeBy?.length || 0}
                            </span>
                            <span className="flex items-center">
                              {card.savedBy?.length > 0 ? (
                                <FaBookmark className="mr-1" />
                              ) : (
                                <FaRegBookmark className="mr-1" />
                              )}
                              {card.savedBy?.length || 0}
                            </span>
                          </div>
                          <div
                            className="bg-[#E60023] text-white p-1 rounded cursor-pointer"
                            onClick={() => handleDelete(card._id)}
                          >
                            <FaTrashAlt size={12} />
                          </div>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-gray-500 text-center col-span-full">
                    No news available for this subject.
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Read More Modal */}
          {isReadMoreOpen && selectedNews && (
            <ModalReadMore
              news={selectedNews}
              onClose={() => setIsReadMoreOpen(false)}
            />
          )}
        </>
      )}
    </div>
  );
};

export default Categories;
