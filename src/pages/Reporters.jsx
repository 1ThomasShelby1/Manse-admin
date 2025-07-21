import React, { useState, useEffect, useRef } from "react";
import { BsCheckCircleFill, BsXCircleFill } from "react-icons/bs";
import { HiTrash } from "react-icons/hi";
import { toast } from "react-hot-toast";
import {
  useApproveRejectReporterMutation,
  useDeleteReportsMutation,
  useGetAllReportersQuery,
} from "../redux/AuthApi";

const Reporters = () => {
  const { data, isLoading, isError, refetch } = useGetAllReportersQuery();
  const [approveRejectReporter] = useApproveRejectReporterMutation();
  const [deleteReporter] = useDeleteReportsMutation();

  const [modalImage, setModalImage] = useState(null);
  const [modalText, setModalText] = useState(null);
  const [filter, setFilter] = useState("pending");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedAccessUserId, setSelectedAccessUserId] = useState(null);
  const [accessMap, setAccessMap] = useState({});
  const dropdownRef = useRef(null);

  useEffect(() => {
    const onEsc = (e) => {
      if (e.key === "Escape") {
        setModalImage(null);
        setModalText(null);
        setSelectedAccessUserId(null);
      }
    };
    const onClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setSelectedAccessUserId(null);
      }
    };
    window.addEventListener("keydown", onEsc);
    window.addEventListener("click", onClickOutside);
    return () => {
      window.removeEventListener("keydown", onEsc);
      window.removeEventListener("click", onClickOutside);
    };
  }, []);

  const allReporters = data?.reporters || [];
  const reporters = allReporters.filter(
    (r) =>
      (filter === "all" || r.isApproved === filter) &&
      r.ReporterName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAction = async (user, action) => {
    try {
      const selectedAccess = accessMap[user._id];
      const payload = { id: user._id };

      // Handle approve/reject/pending actions
      if (["approved", "rejected", "pending"].includes(action)) {
        payload.status = action;

        // Ensure access type is selected for approval or rejection (but not when reverting to pending)
        if (!selectedAccess && action !== "pending" && filter === "pending") {
          toast.error("Please select access type (Both, Blogs, or News)");
          return;
        }

        // ✅ Use correct key casing for backend compatibility
        if (selectedAccess) {
          payload.approvedFor = selectedAccess; // ✅ lowercase 'a'
        }
      }
      // Handle delete action
      else if (action === "deleted") {
        await deleteReporter(user._id).unwrap();
        toast.success("Reporter deleted");
        refetch();
        return;
      }

      // ✅ Debug logs (remove in production)
      console.log("Sending payload keys:", Object.keys(payload));
      console.log("Sending payload full:", JSON.stringify(payload, null, 2));

      // API call
      await approveRejectReporter(payload).unwrap();

      // Show success message
      toast.success(
        payload.approvedFor
          ? `Access "${payload.approvedFor}" marked as ${payload.status}`
          : `Reporter marked as ${payload.status}`
      );

      setSelectedAccessUserId(null);
      refetch();
    } catch (error) {
      console.error("Error during reporter update:", error);
      toast.error("Failed to update reporter");
    }
  };



  const getStatusText = (status) => {
    if (status === "approved") return "Approved";
    if (status === "rejected") return "Rejected";
    return "Pending";
  };

  const renderAccessMenu = (userId) => (
    <div
      className="absolute bg-white shadow border rounded mt-1 z-20 px-3 py-2 text-sm"
      onClick={(e) => e.stopPropagation()} // Prevent closing on click inside
    >
      {["Both", "Blogs", "News"].map((type) => (
        <label key={type} className="flex items-center gap-2 py-1 cursor-pointer">
          <input
            type="radio"
            name={`access-${userId}`}
            value={type}
            checked={accessMap[userId] === type}
            onChange={() => {
              setAccessMap((prev) => ({ ...prev, [userId]: type }));
              toast.success(`${type} access selected`);
              setSelectedAccessUserId(null); // ✅ CLOSE DROPDOWN after selection
            }}
          />
          <span>{type}</span>
        </label>
      ))}
    </div>
  );



  return (
    <div className="p-3 md:p-6 bg-[#D9D9D980] font-tiro min-h-[420px] w-full">
      {/* Filters & Search */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
        <div className="flex space-x-2">
          {["pending", "approved", "all"].map((type) => (
            <button
              key={type}
              onClick={() => {
                setFilter(type);
                setSelectedAccessUserId(null);
              }}
              className={`px-4 py-2 rounded ${filter === type
                ? "bg-[#0f1e36] text-white"
                : "bg-gray-200 text-gray-700"
                }`}
            >
              {type.charAt(0).toUpperCase() + type.slice(1)}
            </button>
          ))}
        </div>
        <input
          type="text"
          placeholder={`Search ${filter} reporters by name...`}
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="border px-4 py-2 rounded w-full sm:w-64 text-sm"
        />
      </div>

      {/* Modal Previews */}
      {modalImage && (
        <>
          <div className="fixed inset-0 bg-black bg-opacity-50 z-40" onClick={() => setModalImage(null)} />
          <div className="fixed inset-0 z-50 flex items-center justify-center">
            <div className="relative">
              <img
                src={modalImage}
                alt="Preview"
                className="max-w-[90vw] max-h-[90vh] rounded-lg shadow-lg"
              />
              <button
                onClick={() => setModalImage(null)}
                className="absolute top-2 right-2 text-white bg-black bg-opacity-60 rounded-full p-1"
              >
                ✕
              </button>
            </div>
          </div>
        </>
      )}

      {modalText && (
        <>
          <div className="fixed inset-0 bg-black bg-opacity-40 z-40" onClick={() => setModalText(null)} />
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-lg shadow-lg p-6 max-w-md w-full">
              <p className="text-sm break-words">{modalText}</p>
              <button className="mt-4 bg-[#0f1e36] text-white px-4 py-2 rounded" onClick={() => setModalText(null)}>
                Close
              </button>
            </div>
          </div>
        </>
      )}

      {/* Desktop View */}
      {!isLoading && !isError && (
        <div className="hidden md:block bg-white border rounded shadow overflow-x-auto">
          <div className="h-[calc(100vh-265px)] overflow-y-auto">
            <table className="w-full table-fixed text-sm">
              <thead className="bg-[#0f1e36] text-white sticky top-0 z-10">
                <tr>
                  <th className="px-1 py-3 text-left w-[12%]">Name</th>
                  <th className="px-1 py-3 text-left w-[18%]">Email</th>
                  <th className="px-1 py-3 text-left w-[12%]">Contact</th>
                  <th className="px-1 py-3 text-left w-[12%]">Registered</th>
                  <th className="px-1 py-3 text-left w-[8%]">Aadhaar</th>
                  {filter !== "pending" && <th className="px-1 py-3 text-left w-[8%]">Profile</th>}
                  <th className="px-1 py-3 text-left w-[18%]">Address</th>
                  {filter === "pending" && <th className="px-1 py-3 text-left w-[12%]">Access</th>}
                  {filter === "all" && <th className="px-1 py-3 text-left w-[8%]">Disable</th>}
                  <th className="px-1 py-3 text-left w-[8%]">Action</th>
                </tr>
              </thead>
              <tbody>
                {reporters.length === 0 ? (
                  <tr>
                    <td colSpan="10" className="text-center py-6 text-gray-500">No {filter} reporters.</td>
                  </tr>
                ) : (
                  reporters.map((user, idx) => (
                    <tr key={user._id} className={idx % 2 === 0 ? "bg-white" : "bg-gray-100"}>
                      <td className="px-1 py-3 text-blue-600 underline cursor-pointer" onClick={() => setModalImage(user.ReporterProfile)}>
                        {user.ReporterName}
                      </td>
                      <td className="px-1 py-3 text-blue-600 cursor-pointer truncate" onClick={() => setModalText(user.email)}>
                        {user.email?.split("@")[0]}...
                      </td>
                      <td className="px-1 py-3">{user.contactNo}</td>
                      <td className="px-1 py-3">{new Date(user.createdAt).toLocaleDateString()}</td>
                      <td className="px-1 py-3">
                        {user.AadharCardImage ? <button onClick={() => setModalImage(user.AadharCardImage)} className="text-blue-600 underline">View</button> : "N/A"}
                      </td>
                      {filter !== "pending" && (
                        <td className="px-1 py-3">
                          {user.ReporterProfile ? <button onClick={() => setModalImage(user.ReporterProfile)} className="text-blue-600 underline">View</button> : "N/A"}
                        </td>
                      )}
                      <td className="px-1 py-3 truncate cursor-pointer text-blue-600" onClick={() => setModalText(user.address)}>
                        {user.address?.split(" ")[0]}...
                      </td>
                      {filter === "pending" && (
                        <td className="px-1 py-3 relative" ref={dropdownRef}>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedAccessUserId((prev) => (prev === user._id ? null : user._id));
                            }}
                            className="bg-[#0f1e36] text-white text-xs px-2 py-1 rounded"
                          >
                            View Access
                          </button>
                          {selectedAccessUserId === user._id && renderAccessMenu(user._id)}
                        </td>
                      )}
                      {filter === "all" && (
                        <td className="px-1 py-3">
                          <button onClick={() => handleAction(user, "pending")} className="bg-[#0f1e36] text-white text-xs px-2 py-1 rounded">
                            Disactive
                          </button>
                        </td>
                      )}
                      <td className="px-1 py-3">
                        {filter === "pending" ? (
                          <div className="flex gap-2">
                            <button onClick={() => handleAction(user, "approved")} className="text-green-600">
                              <BsCheckCircleFill size={20} />
                            </button>
                            <button onClick={() => handleAction(user, "rejected")} className="text-red-600">
                              <BsXCircleFill size={20} />
                            </button>
                          </div>
                        ) : filter === "approved" ? (
                          <button onClick={() => handleAction(user, "deleted")} className="text-red-600">
                            <HiTrash size={20} />
                          </button>
                        ) : (
                          <span className={`px-1 py-1 rounded text-xs font-semibold ${user.isApproved === "approved"
                            ? "bg-green-100 text-green-700"
                            : user.isApproved === "rejected"
                              ? "bg-red-100 text-red-700"
                              : "bg-yellow-100 text-yellow-700"
                            }`}>
                            {getStatusText(user.isApproved)}
                          </span>
                        )}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Mobile Cards */}
      <div className="block md:hidden space-y-4">
        {reporters.length === 0 ? (
          <p className="text-center text-gray-500 py-4">No {filter} reporters.</p>
        ) : (
          reporters.map((user) => (
            <div key={user._id} className="bg-white shadow rounded p-4 text-sm space-y-2 relative">
              <div className="font-semibold text-base text-blue-600 underline cursor-pointer" onClick={() => setModalImage(user.ReporterProfile)}>
                {user.ReporterName}
              </div>
              <div><span className="font-medium">Email:</span> <span className="text-blue-600 underline cursor-pointer" onClick={() => setModalText(user.email)}>{user.email?.split("@")[0]}...</span></div>
              <div><span className="font-medium">Contact:</span> {user.contactNo}</div>
              <div><span className="font-medium">Registered:</span> {new Date(user.createdAt).toLocaleDateString()}</div>
              <div><span className="font-medium">Aadhaar:</span> {user.AadharCardImage ? <button className="text-blue-600 underline" onClick={() => setModalImage(user.AadharCardImage)}>View</button> : "N/A"}</div>
              <div><span className="font-medium">Address:</span> <span className="text-blue-600 underline cursor-pointer" onClick={() => setModalText(user.address)}>{user.address?.split(" ")[0]}...</span></div>

              {filter === "pending" && (
                <div className="relative mt-2" ref={dropdownRef}>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedAccessUserId((prev) => (prev === user._id ? null : user._id));
                    }}
                    className="bg-[#0f1e36] text-white text-xs px-3 py-1 rounded"
                  >
                    View Access
                  </button>
                  {selectedAccessUserId === user._id && renderAccessMenu(user._id)}
                </div>
              )}

              <div className="flex justify-between items-center pt-2">
                {filter === "pending" ? (
                  <div className="flex gap-3">
                    <button onClick={() => handleAction(user, "approved")} className="text-green-600">
                      <BsCheckCircleFill size={20} />
                    </button>
                    <button onClick={() => handleAction(user, "rejected")} className="text-red-600">
                      <BsXCircleFill size={20} />
                    </button>
                  </div>
                ) : filter === "approved" ? (
                  <button onClick={() => handleAction(user, "deleted")} className="text-red-600">
                    <HiTrash size={20} />
                  </button>
                ) : (
                  <span className={`px-2 py-1 rounded text-xs font-semibold ${user.isApproved === "approved"
                    ? "bg-green-100 text-green-700"
                    : user.isApproved === "rejected"
                      ? "bg-red-100 text-red-700"
                      : "bg-yellow-100 text-yellow-700"
                    }`}>
                    {getStatusText(user.isApproved)}
                  </span>
                )}

                {filter === "all" && (
                  <button onClick={() => handleAction(user, "pending")} className="bg-[#0f1e36] text-white text-xs px-2 py-1 rounded">
                    Disactive
                  </button>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Reporters;
