// import { useState } from 'react';
// import { FaTrashAlt } from 'react-icons/fa';
// import { FiEdit2 } from 'react-icons/fi';
// import AddNewsForm from '../components/AddNewsForm';
// import ModalReadMore from '../components/ModalReadMore';
// import {
//   useGetAllMainHeadlinesQuery,
//   useCreateProductToMainHeadlinesMutation,
//   useDeleteSubCategoryMutation,
//   useUpdateHeadlineMutation,
// } from '../redux/AuthApi';
// import { useUpdateNewsStatusMutation } from '../redux/NewsApi';
// import toast from 'react-hot-toast';

// const MainHeadlines = () => {
//   const [showModal, setShowModal] = useState(false);
//   const [modalMode, setModalMode] = useState('add');
//   const [editingNews, setEditingNews] = useState(null);
//   const [isReadMoreOpen, setIsReadMoreOpen] = useState(false);
//   const [selectedNews, setSelectedNews] = useState(null);
//   const [searchTerm, setSearchTerm] = useState('');

//   const { data, isLoading, isError, refetch } = useGetAllMainHeadlinesQuery();
//   const [createHeadline] = useCreateProductToMainHeadlinesMutation();
//   const [deleteSubCategory] = useDeleteSubCategoryMutation();
//   const [updateHeadline] = useUpdateHeadlineMutation();
//   const [moveToLatestNews] = useUpdateNewsStatusMutation();

//   const products = data?.mainHeadlines?.flatMap((i) => i.products) || [];
//   const filteredProducts = products.filter((news) =>
//     news.MainHeadline?.toLowerCase().includes(searchTerm.toLowerCase())
//   );

//   const openAddModal = () => {
//     setModalMode('add');
//     setEditingNews(null);
//     setShowModal(true);
//   };

//   const openEditModal = (news) => {
//     setModalMode('edit');
//     setEditingNews(news);
//     setShowModal(true);
//   };

//   const handleModalSubmit = async (formData) => {
//     try {
//       if (modalMode === 'add') {
//         await createHeadline(formData).unwrap();
//         toast.success('✅ Headline added successfully');
//       } else {
//         await updateHeadline({ id: editingNews._id, formData }).unwrap();
//         toast.success('✏️ Headline updated successfully');
//       }
//       setShowModal(false);
//       refetch();
//     } catch (err) {
//       // console.error(err);
//       toast.error('❌ Failed to save headline');
//     }
//   };

//   const handleDelete = async (id) => {
//     if (!window.confirm('Are you sure you want to delete this headline?')) return;
//     try {
//       await deleteSubCategory(id).unwrap();
//       toast.success('🗑️ Headline deleted successfully');
//       refetch();
//     } catch (err) {
//       // console.error(err);
//       toast.error('❌ Failed to delete headline');
//     }
//   };

//   const handleReadMore = (news) => {
//     setSelectedNews(news);
//     setIsReadMoreOpen(true);
//   };

//   return (
//     <div className="font-tiro max-w-screen-xl mx-auto min-h-[430px]">
//       {/* Header + Search */}
//       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 m-2">
//         <input
//           type="text"
//           placeholder="Search by headlines..."
//           value={searchTerm}
//           onChange={(e) => setSearchTerm(e.target.value)}
//           className="border px-3 py-1 rounded w-full sm:w-64 text-sm"
//         />
//         <button
//           onClick={openAddModal}
//           className="bg-[#0f1e36] text-white px-4 py-2 text-sm rounded hover:bg-[#1c2a48]"
//         >
//           + Add Headline
//         </button>
//       </div>

//       {/* Headlines List */}
//       <div className="bg-[#D9D9D980] shadow rounded space-y-6 p-2 h-[calc(100vh-200px)] overflow-auto">
//         {isLoading && <p className="text-center text-gray-500">Loading headlines...</p>}
//         {isError && <p className="text-center text-red-600">Failed to fetch headlines.</p>}
//         {!isLoading && filteredProducts.length === 0 && (
//           <p className="text-center text-gray-500">No headlines found.</p>
//         )}
//         {filteredProducts.map((news) => (
//           <div
//             key={news._id}
//             className="grid grid-cols-1 sm:grid-cols-[auto_1fr_auto] sm:gap-6 border-b pb-4"
//           >
//             <img
//               src={news.image}
//               alt="news"
//               className="w-full sm:w-32 h-28 object-cover rounded mx-auto sm:mx-0"
//             />
//             <div className="flex flex-col justify-center">
//               <p className="text-xs text-gray-500">
//                 Uploaded On:{' '}
//                 {new Date(news.date).toLocaleDateString('en-GB', {
//                   day: '2-digit',
//                   month: 'short',
//                   year: 'numeric',
//                 })}
//               </p>
//               <h3 className="text-base font-medium mt-2 text-[#12294A] line-clamp-2">
//                 {news.MainHeadline}
//               </h3>

//               {/* Buttons for mobile */}
//               <div className="flex flex-wrap items-center gap-2 mt-3 sm:hidden">
//                 <button
//                   onClick={() => handleReadMore(news)}
//                   className="text-sm text-[#E60023] underline"
//                 >
//                   Read More
//                 </button>
//                 <button
//                   className="bg-[#12294A] text-white text-xs px-3 py-1 rounded"
//                   onClick={async () => {
//                     try {
//                       await moveToLatestNews({ id: news._id, status: 'LatestNews' }).unwrap();
//                       toast.success('✅ Moved to Latest News');
//                       refetch();
//                     } catch (err) {
//                       // console.error('❌ Failed to move:', err);
//                       toast.error('Failed to move to Latest News');
//                     }
//                   }}
//                 >
//                   Move To LatestNews
//                 </button>
//                 <button className="text-[#12294A]" onClick={() => openEditModal(news)}>
//                   <FiEdit2 size={16} />
//                 </button>
//                 <button className="text-[#E60023]" onClick={() => handleDelete(news._id)}>
//                   <FaTrashAlt size={14} />
//                 </button>
//               </div>

//               {/* Buttons for desktop */}
//               <div className="hidden sm:flex flex-col">
//                 <button
//                   onClick={() => handleReadMore(news)}
//                   className="text-sm text-[#E60023] underline mt-3 text-left"
//                 >
//                   Read More
//                 </button>
//                 <button
//                   className="bg-[#12294A] text-white text-xs px-3 py-1 rounded mt-3 w-fit"
//                   onClick={async () => {
//                     try {
//                       await moveToLatestNews({ id: news._id, status: 'LatestNews' }).unwrap();
//                       toast.success('✅ Moved to Latest News');
//                       refetch();
//                     } catch (err) {
//                       // console.error('❌ Failed to move:', err);
//                       toast.error('Failed to move to Latest News');
//                     }
//                   }}
//                 >
//                   Move To LatestNews
//                 </button>
//               </div>
//             </div>

//             {/* Edit/Delete for sm and up */}
//             <div className="hidden sm:flex sm:flex-col justify-center items-center gap-4 text-gray-600 self-start sm:self-center mt-4 sm:mt-0">
//               <button className="text-[#12294A]" onClick={() => openEditModal(news)}>
//                 <FiEdit2 size={16} />
//               </button>
//               <button className="text-[#E60023]" onClick={() => handleDelete(news._id)}>
//                 <FaTrashAlt size={14} />
//               </button>
//             </div>
//           </div>
//         ))}
//       </div>

//       {/* Add/Edit Modal */}
//       {showModal && (
//         <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50 px-4">
//           <div className="bg-white rounded-lg shadow-lg p-4 sm:p-6 relative w-full max-w-6xl max-h-[90vh] overflow-y-auto">
//             <button
//               onClick={() => setShowModal(false)}
//               className="absolute top-2 right-3 text-gray-600 hover:text-black text-2xl font-bold"
//             >
//               &times;
//             </button>
//             <AddNewsForm
//               onSubmit={handleModalSubmit}
//               buttonLabel={modalMode === 'add' ? '+ Add Headline' : 'Save Changes'}
//               defaultValues={
//                 modalMode === 'edit'
//                   ? {
//                       serviceId: editingNews.serviceId,
//                       subcategoryId: editingNews.subcategoryId,
//                       MainHeadline: editingNews.MainHeadline,
//                       Subheadline: editingNews.Subheadline,
//                       Description: editingNews.Description,
//                     }
//                   : {}
//               }
//             />
//           </div>
//         </div>
//       )}

//       {/* Read More Modal */}
//       {isReadMoreOpen && selectedNews && (
//         <ModalReadMore news={selectedNews} onClose={() => setIsReadMoreOpen(false)} />
//       )}
//     </div>
//   );
// };

// export default MainHeadlines;
