import React, { useState } from "react";
import {
  useGetAllComplaintsQuery,
  useAssignComplaintMutation,
} from "../redux/complaintsApi";
import { useGetOfficialsQuery } from "../redux/officialsApi";
import Complaint from "./Complaint";

const ComplaintsDashboard = ({ type }) => {
  const [remarks, setRemarks] = useState({});
  const { data: complaintsData, isLoading } = useGetAllComplaintsQuery();
  const { data: officials } = useGetOfficialsQuery();
  console.log(officials);


  const [assignComplaint] = useAssignComplaintMutation();

  const [assignments, setAssignments] = useState({});

  // Stores instant assigned changes until reload
  const [assignedOverrides, setAssignedOverrides] = useState({});

  const tab = type;

  const statusMap = {
    new: { label: "नवीन", class: "bg-blue-500" },
    inprogress: { label: "कार्य प्रगतीत", class: "bg-yellow-500" },
    overdue: { label: "विलंबित", class: "bg-red-600" },
    solved: { label: "निकाली", class: "bg-green-600" },
    withdrawn: { label: "काढून घेतले", class: "bg-gray-500" },
    discarded: { label: "फेटाळले", class: "bg-black" },
  };


  if (isLoading) {
    return (
      <div className="text-center text-lg font-semibold text-orange-600 py-10">
        लोड होत आहे...
      </div>
    );
  }

  const complaints = complaintsData || [];

  const filteredComplaints =
    type === "new"
      ? []
      : complaints.filter((c) => {
        if (type === "all") return true;
        return c.status === type;
      });

  // 🔥 Helper: Convert assignedTo ID → full official object
  const getAssignedOfficial = (assignedToId) => {
    if (!assignedToId || !officials) return null;

    // If recently assigned (local override)
    const instant = assignedOverrides[assignedToId];
    if (instant) return instant;

    // Find from officials list loaded from DB
    return officials.find((o) => o._id === assignedToId) || null;
  };

  const handleAssignChange = (complaintId, officialId) => {
    setAssignments((prev) => ({
      ...prev,
      [complaintId]: officialId,
    }));
  };

  const handleSendAssignment = async (complaintId) => {
    const officialId = assignments[complaintId];
    const remark = remarks[complaintId] || "";

    if (!officialId) {
      alert("कृपया अधिकारी निवडा");
      return;
    }
    try {
      await assignComplaint({
        id: complaintId,
        assignedTo: officialId,
        remark: remark,
      }).unwrap();

      const selectedOfficial = officials.find((o) => o._id === officialId);

      setAssignedOverrides((prev) => ({
        ...prev,
        [complaintId]: selectedOfficial,
      }));

      // Clear selects + remark
      setAssignments((prev) => {
        const t = { ...prev };
        delete t[complaintId];
        return t;
      });

      setRemarks((prev) => {
        const t = { ...prev };
        delete t[complaintId];
        return t;
      });

      alert("नेमणूक यशस्वी");
    } catch (err) {
      console.error("Assign Error:", err);
      alert("नेमणूक करण्यात अडचण आली");
    }
  };

  return (
    <div className="p-5">
      {/* Tabs */}


      {tab === "new" ? (
        <Complaint />
      ) : (
        <div className="overflow-x-auto shadow-lg border rounded-xl">
          <table className="min-w-full bg-white text-sm">
            <thead className="bg-orange-500 text-white">
              <tr>
                <th className="px-4 py-3">नाव</th>
                <th className="px-4 py-3">गाव / तालुका</th>
                <th className="px-4 py-3">तक्रार</th>
                <th className="px-4 py-3">संपर्क</th>
                <th className="px-4 py-3">विभाग</th>
                <th className="px-4 py-3">असाइन केलेले</th>
                <th className="px-4 py-3">स्थिती</th>
                <th className="px-4 py-3">असाइन करा</th>
              </tr>
            </thead>

            <tbody>
              {filteredComplaints.map((c) => {
                // ⭐ Final Correct Assigned Officer Object
                const assigned =
                  assignedOverrides[c._id] ||
                  getAssignedOfficial(c.assignedTo);

                return (
                  <tr key={c._id} className="border-b hover:bg-orange-50">
                    <td className="px-4 py-3 font-medium">{c.name}</td>

                    <td className="px-4 py-3">
                      {c.village}, {c.taluka}
                    </td>

                    <td className="px-4 py-3">{c.complaint}</td>

                    <td className="px-4 py-3">{c.contact}</td>

                    <td className="px-4 py-3">{c.department}</td>
                    <td className="px-4 py-3 font-semibold">
                      {assigned ? (
                        <>
                          {assigned.name} – {assigned.position}
                          <br />
                          <span className="text-sm text-gray-600">
                            गाव: {assigned.village}{assigned.districtHeadTalukas?.length > 0 ? `, तालुका/जिल्हा: ${assigned.districtHeadTalukas.join(", ")}` : ""}
                          </span>
                        </>
                      ) : (
                        <span className="text-gray-500">Not Assigned</span>
                      )}
                    </td>


                    {/* Status */}
                    <td className="px-4 py-3">
                      {statusMap[c.status] ? (
                        <span
                          className={`px-3 py-1 rounded-full text-white text-xs ${statusMap[c.status].class}`}
                        >
                          {statusMap[c.status].label}
                        </span>
                      ) : (
                        <span className="px-3 py-1 rounded-full bg-gray-400 text-white text-xs">
                          अज्ञात
                        </span>
                      )}
                    </td>


                    {/* Assigning section */}
                    <td className="px-4 py-3">
                      <div className="flex flex-col gap-2">

                        {/* Select Officer */}
                        <select
                          className="border rounded-lg px-2 py-1"
                          value={assignments[c._id] || ""}
                          onChange={(e) =>
                            handleAssignChange(c._id, e.target.value)
                          }
                        >
                          <option value="">-- पदाधिकारी निवडा --</option>
                          {officials?.map((off) => (
                            <option key={off._id} value={off._id}>
                              {off.name} - {off.position} {off.village ? `(${off.village})` : ""}
                            </option>
                          ))}
                        </select>

                        {/* Remark Input */}
                        <input
                          type="text"
                          placeholder="Remarks / सूचना"
                          className="border rounded-lg px-2 py-1"
                          value={remarks[c._id] || ""}
                          onChange={(e) =>
                            setRemarks((prev) => ({
                              ...prev,
                              [c._id]: e.target.value
                            }))
                          }
                        />

                        {/* Assign Button */}
                        <button
                          className="bg-orange-500 text-white py-1 rounded-lg"
                          onClick={() => handleSendAssignment(c._id)}
                        >
                          असाइन करा
                        </button>
                      </div>
                    </td>

                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default ComplaintsDashboard;
