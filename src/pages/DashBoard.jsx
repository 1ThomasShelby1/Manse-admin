import React from "react";
import { useGetAllComplaintsQuery } from "../redux/complaintsApi";

const DashBoard = () => {
  const { data: complaints, isLoading } = useGetAllComplaintsQuery();

  if (isLoading) {
    return (
      <div className="text-center text-lg font-semibold text-orange-600 py-10">
        लोड होत आहे...
      </div>
    );
  }

  const list = complaints || [];

  // Count by status
  const count = {
    new: list.filter((c) => c.status === "new").length,
    inprogress: list.filter((c) => c.status === "inprogress").length,
    overdue: list.filter((c) => c.status === "overdue").length,
    solved: list.filter((c) => c.status === "solved").length,
    withdrawn: list.filter((c) => c.status === "withdrawn").length,
    discarded: list.filter((c) => c.status === "discarded").length,
  };

  const total = list.length;

  const statusUI = [
    { key: "new", label: "नवीन", color: "bg-yellow-500" },
    { key: "inprogress", label: "कार्यरत", color: "bg-green-500" },
    { key: "overdue", label: "विलंबित", color: "bg-red-600" },
    { key: "solved", label: "निकाली", color: "bg-green-800" },
    { key: "withdrawn", label: "काढून घेतली", color: "bg-gray-500" },
    { key: "discarded", label: "फेटाळली", color: "bg-slate-900" },
  ];

  return (
    <div className="p-6">
      {/* Big Box */}
      <div className="relative bg-white shadow-xl border rounded-2xl p-6">

        {/* Total Badge */}
        <div className="absolute top-4 right-4 bg-orange-600 text-white px-4 py-2 rounded-xl text-sm font-semibold shadow-lg">
          एकूण तक्रारी: {total}
        </div>

        <h1 className="text-xl font-bold text-gray-800 mb-5">
          तक्रारींची स्थिती (Dashboard)
        </h1>

        {/* 6 Boxes Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">

          {statusUI.map((s) => (
            <div
              key={s.key}
              className="p-5 rounded-xl shadow-md border bg-gray-50 flex flex-col items-center"
            >
              <span
                className={`px-3 py-1 rounded-full text-white text-xs mb-3 ${s.color}`}
              >
                {s.label}
              </span>

              <h2 className="text-3xl font-bold text-gray-800">
                {count[s.key]}
              </h2>

              <p className="text-sm text-gray-500 mt-1">तक्रारी</p>
            </div>
          ))}

        </div>
      </div>
    </div>
  );
};

export default DashBoard;
