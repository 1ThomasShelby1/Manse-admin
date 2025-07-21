import React, { useState } from "react";
import { FaTrash } from "react-icons/fa";
import { toast } from "react-hot-toast";
import {
  useGetAllUsersQuery,
  useDeleteUserByIdMutation,
} from "../redux/UserApi";

const ManageUser = () => {
  const { data, isLoading, refetch, isError } = useGetAllUsersQuery();
  const [deleteUserById] = useDeleteUserByIdMutation();
  const [searchTerm, setSearchTerm] = useState("");
  const [modalContent, setModalContent] = useState(null);

  const users = Array.isArray(data?.users)
    ? data.users
    : Array.isArray(data)
    ? data
    : [];

  const filteredUsers = users.filter((user) =>
    user?.Name?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDelete = async (userId) => {
    if (!window.confirm("Are you sure you want to delete this user?")) return;
    try {
      await deleteUserById(userId).unwrap();
      toast.success("🗑️ User deleted successfully");
      refetch();
    } catch (error) {
      console.error("Delete error:", error);
      toast.error("❌ Failed to delete user");
    }
  };

  return (
    <div className="p-2 md:p-3 bg-[#D9D9D980] font-tiro w-full mx-auto">
      {/* Modal for full text view */}
      {modalContent && (
        <>
          <div
            className="fixed inset-0 bg-black bg-opacity-40 z-40"
            onClick={() => setModalContent(null)}
          />
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-lg shadow-lg p-6 max-w-md w-full">
              <p className="text-sm break-words">{modalContent}</p>
              <button
                className="mt-4 bg-[#0f1e36] text-white px-4 py-2 rounded"
                onClick={() => setModalContent(null)}
              >
                Close
              </button>
            </div>
          </div>
        </>
      )}

      <div className="border rounded overflow-hidden">
        {/* Search Bar */}
        <div className="p-4 flex justify-end">
          <input
            type="text"
            placeholder="Search user by name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="px-4 py-2 border rounded w-full sm:w-64 text-sm"
          />
        </div>

        {/* Desktop Layout */}
        <div className="hidden sm:block overflow-auto w-full">
          <div className="h-[calc(100vh-240px)] overflow-y-auto">
            <table className="w-full text-sm table-fixed">
              <thead className="bg-[#0f1e36] text-white sticky top-0 z-10">
                <tr>
                  <th className="text-left px-4 py-3 w-[15%]">Name</th>
                  <th className="text-left px-4 py-3 w-[20%]">Email</th>
                  <th className="text-left px-4 py-3 w-[15%]">Contact</th>
                  <th className="text-left px-4 py-3 w-[15%]">Registered</th>
                  <th className="text-left px-4 py-3 w-[25%]">Address</th>
                  <th className="text-left px-4 py-3 w-[10%]">Action</th>
                </tr>
              </thead>
              <tbody>
                {isLoading ? (
                  <tr>
                    <td colSpan="6" className="text-center px-4 py-6 text-gray-500">
                      Loading users...
                    </td>
                  </tr>
                ) : isError ? (
                  <tr>
                    <td colSpan="6" className="text-center px-4 py-6 text-red-500">
                      Failed to fetch users
                    </td>
                  </tr>
                ) : filteredUsers.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="text-center px-4 py-6 text-gray-500">
                      No users found
                    </td>
                  </tr>
                ) : (
                  filteredUsers.map((user, index) => (
                    <tr
                      key={user._id || index}
                      className={index % 2 === 0 ? "bg-white" : "bg-gray-100"}
                    >
                      <td className="px-4 py-3 truncate">{user?.Name || "N/A"}</td>
                      <td
                        className="px-4 py-3 truncate cursor-pointer text-blue-600"
                        title={user?.email}
                        onClick={() => setModalContent(user?.email)}
                      >
                        {user?.email?.split(" ")[0] || "N/A"}...
                      </td>
                      <td className="px-4 py-3">{user?.contactNo || "N/A"}</td>
                      <td className="px-4 py-3">
                        {user?.createdAt
                          ? new Date(user.createdAt).toLocaleDateString()
                          : "N/A"}
                      </td>
                      <td
                        className="px-4 py-3 truncate cursor-pointer text-blue-600"
                        title={user?.address}
                        onClick={() => setModalContent(user?.address)}
                      >
                        {user?.address?.split(" ")[0] || "N/A"}...
                      </td>
                      <td className="px-4 py-3">
                        <FaTrash
                          className="text-[#E60023] cursor-pointer hover:text-red-800"
                          title="Delete User"
                          onClick={() => handleDelete(user._id)}
                        />
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Mobile Layout */}
        <div className="sm:hidden max-h-[750px] overflow-y-auto px-3 py-4 m-2">
          {isLoading ? (
            <div className="text-center text-gray-500">Loading users...</div>
          ) : isError ? (
            <div className="text-center text-red-500">Failed to fetch users</div>
          ) : filteredUsers.length === 0 ? (
            <div className="text-center text-gray-500">No users found</div>
          ) : (
            filteredUsers.map((user, index) => (
              <div
                key={user._id || index}
                className={`border rounded-md p-3 mb-3 text-sm ${
                  index % 2 === 0 ? "bg-white" : "bg-gray-100"
                }`}
              >
                <p><span className="font-semibold">Name:</span> {user?.Name || "N/A"}</p>
                <p
                  className="text-blue-600 cursor-pointer truncate"
                  onClick={() => setModalContent(user?.email)}
                >
                  <span className="font-semibold">Email:</span> {user?.email?.split(" ")[0]}...
                </p>
                <p><span className="font-semibold">Contact:</span> {user?.contactNo || "N/A"}</p>
                <p>
                  <span className="font-semibold">Registered:</span>{" "}
                  {user?.createdAt
                    ? new Date(user.createdAt).toLocaleDateString()
                    : "N/A"}
                </p>
                <p
                  className="text-blue-600 cursor-pointer truncate"
                  onClick={() => setModalContent(user?.address)}
                >
                  <span className="font-semibold">Address:</span> {user?.address?.split(" ")[0]}...
                </p>
                <div className="text-right mt-2">
                  <FaTrash
                    className="text-[#E60023] cursor-pointer hover:text-red-800"
                    title="Delete User"
                    onClick={() => handleDelete(user._id)}
                  />
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default ManageUser;
