import React, { useState } from "react";
import { BsCheckCircleFill, BsXCircleFill } from "react-icons/bs";
import {
  useApproveBlogByIdMutation,
  useRejectBlogByIdMutation,
  useGetAllPendingBlogsQuery,
} from "../redux/BlogApi";
import ModalReadMore from "../components/ModalReadMore";
import toast from "react-hot-toast";

const BlogRequest = () => {
  const { data, isLoading, isError, refetch } = useGetAllPendingBlogsQuery();
  const [approveBlogById, { isLoading: approving }] = useApproveBlogByIdMutation();
  const [rejectBlogById, { isLoading: rejecting }] = useRejectBlogByIdMutation();

  const [showReadMore, setShowReadMore] = useState(false);
  const [currentBlog, setCurrentBlog] = useState(null);

  const pendingBlogs = data?.data || [];

  const approveBlog = async (blog) => {
    try {
      await approveBlogById(blog._id).unwrap();
      toast.success("✅ Blog approved successfully");
      refetch();
    } catch (err) {
      // console.error("Error approving blog:", err);
      toast.error("❌ Failed to approve blog");
    }
  };

  const rejectBlog = async (blog) => {
    try {
      await rejectBlogById(blog._id).unwrap();
      toast.success("❌ Blog rejected");
      refetch();
    } catch (err) {
      // console.error("Error rejecting blog:", err);
      toast.error("❌ Failed to reject blog");
    }
  };

  return (
    <div className="p-4 font-tiro h-[calc(100vh-230px)] bg-[#F5F6FA]">
      <div className="bg-white border rounded-lg overflow-hidden shadow-sm">
        {isLoading ? (
          <div className="p-6 text-center text-gray-600">Loading pending blogs...</div>
        ) : isError ? (
          <div className="p-6 text-center text-red-600">Error loading blogs.</div>
        ) : pendingBlogs.length === 0 ? (
          <div className="p-6 text-center text-gray-500">No pending blogs found.</div>
        ) : (
          <>
            {/* Desktop Table */}
            <div className="overflow-x-auto max-h-[400px] hidden md:block scrollbar-thin scrollbar-thumb-gray-400">
              <table className="w-full text-sm text-left">
                <thead className="bg-[#12294A] text-white sticky top-0 z-10">
                  <tr>
                    <th className="p-3 whitespace-nowrap">Reporter Name</th>
                    <th className="p-3 whitespace-nowrap">Contact No</th>
                    <th className="p-3 whitespace-nowrap">Upload Date</th>
                    <th className="p-3 whitespace-nowrap">News</th>
                    <th className="p-3 text-center whitespace-nowrap">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {pendingBlogs.map((blog, idx) => (
                    <tr
                      key={blog._id}
                      className={`${idx % 2 === 0 ? "bg-white" : "bg-gray-50"} hover:bg-gray-100 transition`}
                    >
                      <td className="p-3">{blog.reporterId?.ReporterName || "Uploaded by admin"}</td>
                      <td className="p-3">{blog.reporterId?.contactNo || "9850516724"}</td>
                      <td className="p-3">{new Date(blog.createdAt).toLocaleDateString()}</td>
                      <td
                        className="p-3 text-blue-600 hover:underline cursor-pointer"
                        onClick={() => {
                          setCurrentBlog(blog);
                          setShowReadMore(true);
                        }}
                      >
                        View Blog
                      </td>
                      <td className="p-3">
                        <div className="flex justify-center gap-3">
                          <button
                            onClick={() => approveBlog(blog)}
                            disabled={approving}
                            className="text-green-600 hover:text-green-800"
                            title="Approve"
                          >
                            <BsCheckCircleFill size={20} />
                          </button>
                          <button
                            onClick={() => rejectBlog(blog)}
                            disabled={rejecting}
                            className="text-[#E60023] hover:text-red-800"
                            title="Reject"
                          >
                            <BsXCircleFill size={20} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile Cards */}
            <div className="block md:hidden space-y-4 p-3 max-h-full overflow-y-auto">
              {pendingBlogs.map((blog) => (
                <div
                  key={blog._id}
                  className="bg-white border rounded shadow-sm p-3 space-y-2"
                >
                  <div className="text-sm">
                    <strong>Reporter:</strong> {blog.reporterId?.ReporterName || "Uploaded by admin"}
                  </div>
                  <div className="text-sm">
                    <strong>Contact:</strong> {blog.reporterId?.contactNo || "N/A"}
                  </div>
                  <div className="text-sm">
                    <strong>Uploaded:</strong> {new Date(blog.createdAt).toLocaleDateString()}
                  </div>
                  <div
                    className="text-blue-600 text-sm underline cursor-pointer"
                    onClick={() => {
                      setCurrentBlog(blog);
                      setShowReadMore(true);
                    }}
                  >
                    View Blog
                  </div>
                  <div className="flex justify-start gap-4 pt-2">
                    <button
                      onClick={() => approveBlog(blog)}
                      disabled={approving}
                      className="text-green-600 hover:text-green-800"
                      title="Approve"
                    >
                      <BsCheckCircleFill size={20} />
                    </button>
                    <button
                      onClick={() => rejectBlog(blog)}
                      disabled={rejecting}
                      className="text-[#E60023] hover:text-red-800"
                      title="Reject"
                    >
                      <BsXCircleFill size={20} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>

      {/* Read More Modal */}
      {showReadMore && currentBlog && (
        <ModalReadMore
          news={currentBlog}
          onClose={() => setShowReadMore(false)}
        />
      )}
    </div>
  );
};

export default BlogRequest;
