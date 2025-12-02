import React, { useState } from "react";
import {
  useAddOfficialMutation,
  useGetOfficialsQuery,
  useDeleteOfficialMutation,
  useUpdateOfficialMutation,
} from "../redux/officialsApi";

const talukas = [
  "बागलाण (सटाणा)", "चांदवड", "देवळा", "दिंडोरी", "इगतपुरी",
  "कळवण", "मालेगाव", "नांदगाव", "नाशिक", "निफाड",
  "पेठ", "सिन्नर", "सुरगाणा", "त्र्यंबकेश्वर", "येवला"
];

const divisions = [
  "विभाग 1", "विभाग 2", "विभाग 3", "विभाग 4",
  "विभाग 5", "विभाग 6", "विभाग 7", "विभाग 8",
  "विभाग 9", "विभाग 10", "विभाग 11", "विभाग 12",
  "विभाग 13", "विभाग 14", "विभाग 15", "विभाग 16"
];

const cities = [
  "नाशिक", "भगूर", "देवळाली कॅम्प", "कळवण",
  "सुरगाणा", "पेठ", "त्र्यंबकेश्वर", "इगतपुरी",
  "घोटी", "सिन्नर", "दिंडोरी", "ओझर",
  "पिंपळगाव", "निफाड", "लासलगाव", "विंचूर",
  "येवला", "मनमाड", "नंदगाव", "चांदवड", "देवळा", "मालेगाव", "सटाणा"
];

const positions = [
  { label: "जिल्हाध्यक्ष", key: "districtHead", options: talukas },
  { label: "उपजिल्हा अध्यक्ष", key: "subDistrictHead", options: talukas },
  { label: "तालुकाध्यक्ष", key: "talukaHead", options: talukas },
  { label: "शहराध्यक्ष", key: "cityHead", options: cities },
  { label: "विभागाध्यक्ष", key: "divisionHead", options: divisions },
  { label: "उपशहर अध्यक्ष", key: "subCityHead", options: cities },
];

const AddNews = ({ type }) => {
  const activeTab = type; // from props

  const [addOfficial] = useAddOfficialMutation();
  const [updateOfficial] = useUpdateOfficialMutation();
  const { data: officials = [], refetch, isLoading: listLoading } = useGetOfficialsQuery();
  const [deleteOfficial] = useDeleteOfficialMutation();

  const [viewData, setViewData] = useState(null);
  const [editData, setEditData] = useState(null);

  console.log(viewData);


  const emptyForm = {
    name: "",
    mobile: "",
    watsapp: "",
    dateOfBirth: "",
    email: "",
    password: "",
    address: "",
    passport: null,
    position: "",
    village: "",
    districtHeadTalukas: [],
  };

  const [form, setForm] = useState(emptyForm);

  const handleChange = (e, customFormSetter = setForm) => {
    const { name, value, type, checked, files } = e.target;

    if (type === "checkbox") {
      customFormSetter((prev) => {
        const arr = prev[name] || [];
        return checked
          ? { ...prev, [name]: [...arr, value] }
          : { ...prev, [name]: arr.filter((v) => v !== value) };
      });
    } else if (files) {
      customFormSetter((p) => ({ ...p, [name]: files[0] }));
    } else {
      customFormSetter((p) => ({ ...p, [name]: value }));
    }
  };


  const handleSubmit = async (e) => {
    e.preventDefault();

    const fd = new FormData();
    Object.keys(form).forEach((k) => fd.append(k, form[k]));

    try {
      await addOfficial(fd).unwrap();
      alert("पदाधिकारी यशस्वीरित्या जोडला गेला!");
      setForm(emptyForm);
      refetch();
    } catch {
      alert("काहीतरी चूक झाली.");
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("तुम्हाला खात्री आहे का ?")) {
      await deleteOfficial(id);
      refetch();
    }
  };

  // ===========================
  // 🔧 UPDATE OFFICIAL (EDIT)
  // ===========================
  const handleEditSubmit = async (e) => {
    e.preventDefault();

    const fd = new FormData();
    Object.keys(editData).forEach((k) => {
      if (editData[k] !== null) fd.append(k, editData[k]);
    });

    try {
      await updateOfficial({ id: editData._id, data: fd }).unwrap();
      alert("माहिती अपडेट केली!");
      setEditData(null);
      refetch();
    } catch (err) {
      alert("त्रुटी आली.");
    }
  };

  return (
    <div className="bg-gradient-to-br from-orange-50 to-orange-100 p-4 flex justify-center">
      <div className="bg-white shadow-2xl rounded-2xl p-6 w-full max-w-5xl overflow-y-auto max-h-[75vh]">

        {/* ========================= */}
        {/* ADD NEW OFFICIAL FORM    */}
        {/* ========================= */}
        {type === "add" && (
          <form onSubmit={handleSubmit} className="space-y-6">

            {/* Name + Mobile */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label>नाव:</label>
                <input type="text" name="name" value={form.name} onChange={handleChange}
                  className="w-full border p-2 rounded" required />
              </div>

              <div>
                <label>मोबाईल:</label>
                <input type="text" name="mobile" value={form.mobile} onChange={handleChange}
                  className="w-full border p-2 rounded" required />
              </div>
            </div>

            {/* WhatsApp + DOB */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label>व्हॉट्सअॅप:</label>
                <input type="text" name="watsapp" value={form.watsapp} onChange={handleChange}
                  className="w-full border p-2 rounded" />
              </div>

              <div>
                <label>जन्मतारीख:</label>
                <input type="date" name="dateOfBirth" value={form.dateOfBirth} onChange={handleChange}
                  className="w-full border p-2 rounded" />
              </div>
            </div>

            {/* Email + Password */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label>ई-मेल:</label>
                <input type="email" name="email" value={form.email} onChange={handleChange}
                  className="w-full border p-2 rounded" />
              </div>

              <div>
                <label>पासवर्ड:</label>
                <input type="password" name="password" value={form.password} onChange={handleChange}
                  className="w-full border p-2 rounded" />
              </div>
            </div>

            {/* Address */}
            <div>
              <label>पत्ता:</label>
              <textarea name="address" value={form.address} onChange={handleChange}
                className="w-full border p-2 rounded" rows={3}></textarea>
            </div>

            {/* Position selector */}
            <label className="block">पद निवडा:</label>

            <div className="space-y-2">
              {positions.map((pos) => (
                <div key={pos.key} className="border p-3 rounded bg-orange-50">
                  <div className="flex items-center space-x-3">
                    <input
                      type="radio"
                      name="position"
                      value={pos.key}
                      checked={form.position === pos.key}
                      onChange={(e) => {
                        handleChange(e);
                        setForm((p) => ({ ...p, village: "", districtHeadTalukas: [] }));
                      }}
                    />
                    <span>{pos.label}</span>
                  </div>

                  {/* CHECKBOX ONLY FOR जिल्हाध्यक्ष */}
                  {form.position === "districtHead" && pos.key === "districtHead" && (
                    <div className="mt-3 grid grid-cols-2 gap-2">
                      {talukas.map((t) => (
                        <label key={t} className="flex items-center space-x-2">
                          <input
                            type="checkbox"
                            name="districtHeadTalukas"
                            value={t}
                            checked={form.districtHeadTalukas.includes(t)}
                            onChange={handleChange}
                          />
                          <span>{t}</span>
                        </label>
                      ))}
                    </div>
                  )}

                  {/* OLD DROPDOWN FOR ALL OTHER POSITIONS */}
                  {form.position === pos.key && pos.key !== "districtHead" && (
                    <select
                      name="village"
                      value={form.village}
                      onChange={handleChange}
                      className="border p-1 rounded mt-2"
                    >
                      <option value="">पसंती करा</option>
                      {pos.options.map((o) => (
                        <option key={o} value={o}>
                          {o}
                        </option>
                      ))}
                    </select>
                  )}
                </div>
              ))}
            </div>


            {/* Passport */}
            <div>
              <label>पासपोर्ट अपलोड:</label>
              <input type="file" name="passport" accept="image/*" onChange={handleChange} />
            </div>

            <button className="w-full bg-orange-600 text-white py-2 rounded">
              जोडा
            </button>
          </form>
        )}

        {/* ========================= */}
        {/* MANAGE OFFICIALS         */}
        {/* ========================= */}
        {type === "manage" && (
          <div>
            {listLoading ? (
              <p className="text-center">लोड होत आहे...</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full border">
                  <thead className="bg-orange-100">
                    <tr>
                      <th className="p-2 border">नाव</th>
                      <th className="p-2 border">मोबाईल</th>
                      <th className="p-2 border">पद</th>
                      <th className="p-2 border">पर्याय</th>
                    </tr>
                  </thead>
                  <tbody>
                    {officials.map((o) => (
                      <tr key={o._id} className="text-center">
                        <td className="p-2 border">{o.name}</td>
                        <td className="p-2 border">{o.mobile}</td>
                        <td className="p-2 border">{o.position}</td>
                        <td className="p-2 border space-x-2">
                          <button className="bg-blue-600 text-white px-3 py-1 rounded"
                            onClick={() => setViewData(o)}>तपशील</button>

                          <button className="bg-green-600 text-white px-3 py-1 rounded"
                            onClick={() => setEditData(o)}>संपादित</button>

                          <button className="bg-red-600 text-white px-3 py-1 rounded"
                            onClick={() => handleDelete(o._id)}>डिलीट</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* ========================= */}
        {/* VIEW DETAILS MODAL       */}
        {/* ========================= */}
        {viewData && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
            <div className="bg-white rounded-xl p-6 w-full max-w-lg">
              <h2 className="text-xl font-semibold mb-2">{viewData.name}</h2>

              {viewData.passport && (
                <img src={viewData.passport} alt="passport"
                  className="w-32 h-32 object-cover rounded mb-3" />
              )}

              <p><b>मोबाईल:</b> {viewData.mobile}</p>
              <p><b>व्हॉट्सअॅप:</b> {viewData.watsapp}</p>
              <p><b>जन्म तिथी:</b> {viewData.dateOfBirth}</p>
              <p><b>ई-मेल:</b> {viewData.email}</p>
              <p><b>पद:</b> {viewData.position}</p>
              <p><b>परिसर:</b>
                {viewData.position === "districtHead"
                  ? viewData.districtHeadTalukas?.join(", ")
                  : viewData.village}
              </p>
              <p><b>पत्ता:</b> {viewData.address}</p>
              <p><b>नोंदणी दिनांक:</b> {new Date(viewData.createdAt).toLocaleString()}</p>

              <div className="flex justify-end mt-4">
                <button onClick={() => setViewData(null)}
                  className="bg-gray-600 text-white px-4 py-2 rounded">बंद</button>
              </div>
            </div>
          </div>
        )}

        {/* ========================= */}
        {/* EDIT MODAL               */}
        {/* ========================= */}
        {editData && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
            <form
              onSubmit={handleEditSubmit}
              className="bg-white rounded-xl p-6 w-full max-w-xl space-y-5 overflow-y-auto max-h-[90vh]"
            >
              <h2 className="text-xl font-semibold">संपादित करा: {editData.name}</h2>

              {/* Passport preview + new upload */}
              <div>
                <label className="block mb-2">सध्याचा पासपोर्ट:</label>

                {editData.passport && (
                  <img
                    src={editData.passport}
                    alt="passport"
                    className="w-32 h-32 object-cover border rounded mb-3"
                  />
                )}

                <label>नवीन पासपोर्ट (पर्यायी):</label>
                <input
                  type="file"
                  name="passport"
                  accept="image/*"
                  onChange={(e) => handleChange(e, setEditData)}
                />
              </div>


              {/* नाव + मोबाईल */}
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label>नाव:</label>
                  <input
                    className="w-full border p-2 rounded"
                    name="name"
                    value={editData.name}
                    onChange={(e) => handleChange(e, setEditData)}
                    required
                  />
                </div>

                <div>
                  <label>मोबाईल:</label>
                  <input
                    className="w-full border p-2 rounded"
                    name="mobile"
                    value={editData.mobile}
                    onChange={(e) => handleChange(e, setEditData)}
                    required
                  />
                </div>
              </div>

              {/* WhatsApp + DOB */}
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label>व्हॉट्सअॅप:</label>
                  <input
                    className="w-full border p-2 rounded"
                    name="watsapp"
                    value={editData.watsapp}
                    onChange={(e) => handleChange(e, setEditData)}
                  />
                </div>

                <div>
                  <label>जन्मतारीख:</label>
                  <input
                    type="date"
                    className="w-full border p-2 rounded"
                    name="dateOfBirth"
                    value={editData.dateOfBirth}
                    onChange={(e) => handleChange(e, setEditData)}
                  />
                </div>
              </div>

              {/* Email + Password */}
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label>ई-मेल:</label>
                  <input
                    className="w-full border p-2 rounded"
                    name="email"
                    value={editData.email}
                    onChange={(e) => handleChange(e, setEditData)}
                  />
                </div>

                <div>
                  <label>पासवर्ड (पर्यायी):</label>
                  <input
                    type="password"
                    className="w-full border p-2 rounded"
                    name="password"
                    value={editData.password || ""}
                    onChange={(e) => handleChange(e, setEditData)}
                    placeholder="नवीन पासवर्ड टाका (पर्यायी)"
                  />
                </div>
              </div>

              {/* Address */}
              <div>
                <label>पत्ता:</label>
                <textarea
                  className="w-full border p-2 rounded"
                  rows={3}
                  name="address"
                  value={editData.address}
                  onChange={(e) => handleChange(e, setEditData)}
                ></textarea>
              </div>

              {/* Position Selector */}
              <div>
                <label className="block mb-1">पद निवडा:</label>

                <div className="space-y-2">
                  {positions.map((pos) => (
                    <div key={pos.key} className="flex items-center space-x-3">
                      <input
                        type="radio"
                        name="position"
                        value={pos.key}
                        checked={editData.position === pos.key}
                        onChange={(e) => {
                          handleChange(e, setEditData);
                          setEditData((p) => ({ ...p, village: "" }));
                        }}
                      />
                      <span>{pos.label}</span>

                      {editData.position === pos.key && (
                        <select
                          name="village"
                          value={editData.village}
                          onChange={(e) => handleChange(e, setEditData)}
                          className="border p-1 rounded"
                        >
                          <option value="">पसंती करा</option>
                          {pos.options.map((o) => (
                            <option key={o} value={o}>
                              {o}
                            </option>
                          ))}
                        </select>
                      )}
                    </div>
                  ))}
                </div>
              </div>


              {/* Buttons */}
              <div className="flex justify-end space-x-3">
                <button
                  type="button"
                  className="bg-gray-500 text-white px-4 py-2 rounded"
                  onClick={() => setEditData(null)}
                >
                  रद्द
                </button>

                <button
                  type="submit"
                  className="bg-green-600 text-white px-4 py-2 rounded"
                >
                  अपडेट
                </button>
              </div>
            </form>
          </div>
        )}


      </div>
    </div>
  );
};

export default AddNews;


// import React, { useState } from "react";
// import {
//   useAddOfficialMutation,
//   useGetOfficialsQuery,
//   useDeleteOfficialMutation,
//   useUpdateOfficialMutation,
// } from "../redux/officialsApi";

// const talukas = [
//   "बागलाण (सटाणा)", "चांदवड", "देवळा", "दिंडोरी", "इगतपुरी",
//   "कळवण", "मालेगाव", "नांदगाव", "नाशिक", "निफाड",
//   "पेठ", "सिन्नर", "सुरगाणा", "त्र्यंबकेश्वर", "येवला"
// ];

// const divisions = [
//   "विभाग 1", "विभाग 2", "विभाग 3", "विभाग 4",
//   "विभाग 5", "विभाग 6", "विभाग 7", "विभाग 8",
//   "विभाग 9", "विभाग 10", "विभाग 11", "विभाग 12",
//   "विभाग 13", "विभाग 14", "विभाग 15", "विभाग 16"
// ];

// const cities = [
//   "शहर 1", "शहर 2", "शहर 3", "शहर 4",
//   "शहर 5", "शहर 6", "शहर 7", "शहर 8",
//   "शहर 9", "शहर 10", "शहर 11", "शहर 12",
//   "शहर 13", "शहर 14", "शहर 15", "शहर 16"
// ];

// const positions = [
//   { label: "जिल्हाध्यक्ष", key: "districtHead", options: talukas },
//   { label: "उपजिल्हा अध्यक्ष", key: "subDistrictHead", options: talukas },
//   { label: "तालुकाध्यक्ष", key: "talukaHead", options: talukas },
//   { label: "शहराध्यक्ष", key: "cityHead", options: cities },
//   { label: "विभागाध्यक्ष", key: "divisionHead", options: divisions },
//   { label: "उपशहर अध्यक्ष", key: "subCityHead", options: cities },
// ];

// const AddNews = () => {
//   const [activeTab, setActiveTab] = useState("add");

//   const [addOfficial] = useAddOfficialMutation();
//   const [updateOfficial] = useUpdateOfficialMutation();
//   const { data: officials = [], refetch, isLoading: listLoading } = useGetOfficialsQuery();
//   const [deleteOfficial] = useDeleteOfficialMutation();

//   const [viewData, setViewData] = useState(null);
//   const [editData, setEditData] = useState(null);

//   const emptyForm = {
//     name: "",
//     mobile: "",
//     watsapp: "",
//     dateOfBirth: "",
//     email: "",
//     password: "",
//     address: "",
//     passport: null,
//     position: "",
//     village: "",
//     districtHeadTalukas: [],

//   };

//   const [form, setForm] = useState(emptyForm);

//   // 2. Change your handleChange to handle both text/select and checkbox
//   const handleChange = (e, customFormSetter = setForm) => {
//     const { name, value, type, checked, files } = e.target;

//     if (type === "checkbox") {
//       customFormSetter((prev) => {
//         const prevArr = prev[name] || [];
//         if (checked) {
//           return { ...prev, [name]: [...prevArr, value] };
//         } else {
//           return { ...prev, [name]: prevArr.filter((v) => v !== value) };
//         }
//       });
//     } else if (files) {
//       customFormSetter((p) => ({ ...p, [name]: files[0] }));
//     } else {
//       customFormSetter((p) => ({ ...p, [name]: value }));
//     }
//   };


//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     const fd = new FormData();

//     for (const key of Object.keys(form)) {
//       const val = form[key];
//       if (Array.isArray(val)) {
//         // Append each array item separately
//         val.forEach((item) => {
//           fd.append(`${key}[]`, item);
//         });
//       } else if (val instanceof File) {
//         // If it's a file
//         fd.append(key, val, val.name);
//       } else if (val !== undefined && val !== null) {
//         // For string, number, etc.
//         fd.append(key, val);
//       }
//     }

//     try {
//       await addOfficial(fd).unwrap();
//       alert("Official added successfully!");
//       setForm(emptyForm);
//       refetch();
//     } catch (err) {
//       console.error("Error adding official:", err);
//       alert("Error while adding official.");
//     }
//   };

//   const handleDelete = async (id) => {
//     if (window.confirm("तुम्हाला खात्री आहे का ?")) {
//       await deleteOfficial(id);
//       refetch();
//     }
//   };

//   // ===========================
//   // 🔧 UPDATE OFFICIAL (EDIT)
//   // ===========================
//   const handleEditSubmit = async (e) => {
//     e.preventDefault();

//     const fd = new FormData();
//     Object.keys(editData).forEach((k) => {
//       if (editData[k] !== null) fd.append(k, editData[k]);
//     });

//     try {
//       await updateOfficial({ id: editData._id, data: fd }).unwrap();
//       alert("माहिती अपडेट केली!");
//       setEditData(null);
//       refetch();
//     } catch (err) {
//       alert("त्रुटी आली.");
//     }
//   };

//   return (
//     <div className="bg-gradient-to-br from-orange-50 to-orange-100 p-4 flex justify-center">
//       <div className="bg-white shadow-2xl rounded-2xl p-6 w-full max-w-5xl overflow-y-auto max-h-[75vh]">

//         {/* TABS */}
//         <div className="flex border-b mb-4">
//           {["add", "manage"].map((t) => (
//             <button
//               key={t}
//               className={`flex-1 py-2 text-lg font-medium ${activeTab === t ? "text-orange-600 border-b-2 border-orange-600" : "text-gray-500"
//                 }`}
//               onClick={() => setActiveTab(t)}
//             >
//               {t === "add" ? "पदाधिकारी जोडा" : "पदाधिकारी व्यवस्थापन करा"}
//             </button>
//           ))}
//         </div>

//         {/* ========================= */}
//         {/* ADD NEW OFFICIAL FORM    */}
//         {/* ========================= */}
//         {activeTab === "add" && (
//           <form onSubmit={handleSubmit} className="space-y-6">

//             {/* Name + Mobile */}
//             <div className="grid sm:grid-cols-2 gap-4">
//               <div>
//                 <label>नाव:</label>
//                 <input type="text" name="name" value={form.name} onChange={handleChange}
//                   className="w-full border p-2 rounded" required />
//               </div>

//               <div>
//                 <label>मोबाईल:</label>
//                 <input type="text" name="mobile" value={form.mobile} onChange={handleChange}
//                   className="w-full border p-2 rounded" required />
//               </div>
//             </div>

//             {/* WhatsApp + DOB */}
//             <div className="grid sm:grid-cols-2 gap-4">
//               <div>
//                 <label>व्हॉट्सअॅप:</label>
//                 <input type="text" name="watsapp" value={form.watsapp} onChange={handleChange}
//                   className="w-full border p-2 rounded" />
//               </div>

//               <div>
//                 <label>जन्मतारीख:</label>
//                 <input type="date" name="dateOfBirth" value={form.dateOfBirth} onChange={handleChange}
//                   className="w-full border p-2 rounded" />
//               </div>
//             </div>

//             {/* Email + Password */}
//             <div className="grid sm:grid-cols-2 gap-4">
//               <div>
//                 <label>ई-मेल:</label>
//                 <input type="email" name="email" value={form.email} onChange={handleChange}
//                   className="w-full border p-2 rounded" />
//               </div>

//               <div>
//                 <label>पासवर्ड:</label>
//                 <input type="password" name="password" value={form.password} onChange={handleChange}
//                   className="w-full border p-2 rounded" />
//               </div>
//             </div>

//             {/* Address */}
//             <div>
//               <label>पत्ता:</label>
//               <textarea name="address" value={form.address} onChange={handleChange}
//                 className="w-full border p-2 rounded" rows={3}></textarea>
//             </div>

//             {/* Position selector */}
//             <label className="block">पद निवडा:</label>
//             <div className="space-y-2">
//               {positions.map((pos) => (
//                 <div key={pos.key} className="flex flex-col space-y-1">
//                   <div className="flex items-center space-x-3">
//                     <input
//                       type="radio"
//                       name="position"
//                       value={pos.key}
//                       checked={form.position === pos.key}
//                       onChange={(e) => {
//                         handleChange(e);
//                         // reset taluka checkboxes when position changes
//                         if (pos.key !== "districtHead") {
//                           setForm((p) => ({ ...p, districtHeadTalukas: [] }));
//                         }
//                       }}
//                     />
//                     <span>{pos.label}</span>
//                   </div>

//                   {pos.key === "districtHead" && form.position === "districtHead" && (
//                     <div className="pl-6 grid grid-cols-3 gap-2">
//                       {talukas.map((t) => (
//                         <label key={t} className="flex items-center space-x-2">
//                           <input
//                             type="checkbox"
//                             name="districtHeadTalukas"
//                             value={t}
//                             checked={form.districtHeadTalukas.includes(t)}
//                             onChange={handleChange}
//                           />
//                           <span>{t}</span>
//                         </label>
//                       ))}
//                     </div>
//                   )}

//                   {pos.key !== "districtHead" && form.position === pos.key && (
//                     <select
//                       name="village"
//                       value={form.village}
//                       onChange={handleChange}
//                       className="border p-1 rounded"
//                     >
//                       <option value="">पसंती करा</option>
//                       {pos.options.map((o) => (
//                         <option key={o} value={o}>
//                           {o}
//                         </option>
//                       ))}
//                     </select>
//                   )}
//                 </div>
//               ))}

//             </div>

//             {/* Passport */}
//             <div>
//               <label>पासपोर्ट अपलोड:</label>
//               <input type="file" name="passport" accept="image/*" onChange={handleChange} />
//             </div>

//             <button className="w-full bg-orange-600 text-white py-2 rounded">
//               जोडा
//             </button>
//           </form>
//         )}

//         {/* ========================= */}
//         {/* MANAGE OFFICIALS         */}
//         {/* ========================= */}
//         {activeTab === "manage" && (
//           <div>
//             {listLoading ? (
//               <p className="text-center">लोड होत आहे...</p>
//             ) : (
//               <div className="overflow-x-auto">
//                 <table className="w-full border">
//                   <thead className="bg-orange-100">
//                     <tr>
//                       <th className="p-2 border">नाव</th>
//                       <th className="p-2 border">मोबाईल</th>
//                       <th className="p-2 border">पद</th>
//                       <th className="p-2 border">पर्याय</th>
//                     </tr>
//                   </thead>
//                   <tbody>
//                     {officials.map((o) => (
//                       <tr key={o._id} className="text-center">
//                         <td className="p-2 border">{o.name}</td>
//                         <td className="p-2 border">{o.mobile}</td>
//                         <td className="p-2 border">{o.position}</td>
//                         <td className="p-2 border space-x-2">
//                           <button className="bg-blue-600 text-white px-3 py-1 rounded"
//                             onClick={() => setViewData(o)}>तपशील</button>

//                           <button className="bg-green-600 text-white px-3 py-1 rounded"
//                             onClick={() => setEditData(o)}>संपादित</button>

//                           <button className="bg-red-600 text-white px-3 py-1 rounded"
//                             onClick={() => handleDelete(o._id)}>डिलीट</button>
//                         </td>
//                       </tr>
//                     ))}
//                   </tbody>
//                 </table>
//               </div>
//             )}
//           </div>
//         )}

//         {/* ========================= */}
//         {/* VIEW DETAILS MODAL       */}
//         {/* ========================= */}
//         {viewData && (
//           <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
//             <div className="bg-white rounded-xl p-6 w-full max-w-lg">
//               <h2 className="text-xl font-semibold mb-2">{viewData.name}</h2>

//               {viewData.passport && (
//                 <img src={viewData.passport} alt="passport"
//                   className="w-32 h-32 object-cover rounded mb-3" />
//               )}

//               <p><b>मोबाईल:</b> {viewData.mobile}</p>
//               <p><b>व्हॉट्सअॅप:</b> {viewData.watsapp}</p>
//               <p><b>जन्म तिथी:</b> {viewData.dateOfBirth}</p>
//               <p><b>ई-मेल:</b> {viewData.email}</p>
//               <p><b>पद:</b> {viewData.position}</p>
//               <p><b>परिसर:</b> {viewData.village}</p>
//               <p><b>पत्ता:</b> {viewData.address}</p>
//               <p><b>नोंदणी दिनांक:</b> {new Date(viewData.createdAt).toLocaleString()}</p>

//               <div className="flex justify-end mt-4">
//                 <button onClick={() => setViewData(null)}
//                   className="bg-gray-600 text-white px-4 py-2 rounded">बंद</button>
//               </div>
//             </div>
//           </div>
//         )}

//         {/* ========================= */}
//         {/* EDIT MODAL               */}
//         {/* ========================= */}
//         {editData && (
//           <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
//             <form
//               onSubmit={handleEditSubmit}
//               className="bg-white rounded-xl p-6 w-full max-w-xl space-y-5 overflow-y-auto max-h-[90vh]"
//             >
//               <h2 className="text-xl font-semibold">संपादित करा: {editData.name}</h2>

//               {/* Passport preview + new upload */}
//               <div>
//                 <label className="block mb-2">सध्याचा पासपोर्ट:</label>

//                 {editData.passport && (
//                   <img
//                     src={editData.passport}
//                     alt="passport"
//                     className="w-32 h-32 object-cover border rounded mb-3"
//                   />
//                 )}

//                 <label>नवीन पासपोर्ट (पर्यायी):</label>
//                 <input
//                   type="file"
//                   name="passport"
//                   accept="image/*"
//                   onChange={(e) => handleChange(e, setEditData)}
//                 />
//               </div>


//               {/* नाव + मोबाईल */}
//               <div className="grid sm:grid-cols-2 gap-4">
//                 <div>
//                   <label>नाव:</label>
//                   <input
//                     className="w-full border p-2 rounded"
//                     name="name"
//                     value={editData.name}
//                     onChange={(e) => handleChange(e, setEditData)}
//                     required
//                   />
//                 </div>

//                 <div>
//                   <label>मोबाईल:</label>
//                   <input
//                     className="w-full border p-2 rounded"
//                     name="mobile"
//                     value={editData.mobile}
//                     onChange={(e) => handleChange(e, setEditData)}
//                     required
//                   />
//                 </div>
//               </div>

//               {/* WhatsApp + DOB */}
//               <div className="grid sm:grid-cols-2 gap-4">
//                 <div>
//                   <label>व्हॉट्सअॅप:</label>
//                   <input
//                     className="w-full border p-2 rounded"
//                     name="watsapp"
//                     value={editData.watsapp}
//                     onChange={(e) => handleChange(e, setEditData)}
//                   />
//                 </div>

//                 <div>
//                   <label>जन्मतारीख:</label>
//                   <input
//                     type="date"
//                     className="w-full border p-2 rounded"
//                     name="dateOfBirth"
//                     value={editData.dateOfBirth}
//                     onChange={(e) => handleChange(e, setEditData)}
//                   />
//                 </div>
//               </div>

//               {/* Email + Password */}
//               <div className="grid sm:grid-cols-2 gap-4">
//                 <div>
//                   <label>ई-मेल:</label>
//                   <input
//                     className="w-full border p-2 rounded"
//                     name="email"
//                     value={editData.email}
//                     onChange={(e) => handleChange(e, setEditData)}
//                   />
//                 </div>

//                 <div>
//                   <label>पासवर्ड (पर्यायी):</label>
//                   <input
//                     type="password"
//                     className="w-full border p-2 rounded"
//                     name="password"
//                     value={editData.password || ""}
//                     onChange={(e) => handleChange(e, setEditData)}
//                     placeholder="नवीन पासवर्ड टाका (पर्यायी)"
//                   />
//                 </div>
//               </div>

//               {/* Address */}
//               <div>
//                 <label>पत्ता:</label>
//                 <textarea
//                   className="w-full border p-2 rounded"
//                   rows={3}
//                   name="address"
//                   value={editData.address}
//                   onChange={(e) => handleChange(e, setEditData)}
//                 ></textarea>
//               </div>

//               {/* Position Selector */}
//               <div>
//                 <label className="block mb-1">पद निवडा:</label>

//                 <div className="space-y-2">
//                   {positions.map((pos) => (
//                     <div key={pos.key} className="flex items-center space-x-3">
//                       <input
//                         type="radio"
//                         name="position"
//                         value={pos.key}
//                         checked={editData.position === pos.key}
//                         onChange={(e) => {
//                           handleChange(e, setEditData);
//                           setEditData((p) => ({ ...p, village: "" }));
//                         }}
//                       />
//                       <span>{pos.label}</span>

//                       {editData.position === pos.key && (
//                         <select
//                           name="village"
//                           value={editData.village}
//                           onChange={(e) => handleChange(e, setEditData)}
//                           className="border p-1 rounded"
//                         >
//                           <option value="">पसंती करा</option>
//                           {pos.options.map((o) => (
//                             <option key={o} value={o}>
//                               {o}
//                             </option>
//                           ))}
//                         </select>
//                       )}
//                     </div>
//                   ))}
//                 </div>
//               </div>


//               {/* Buttons */}
//               <div className="flex justify-end space-x-3">
//                 <button
//                   type="button"
//                   className="bg-gray-500 text-white px-4 py-2 rounded"
//                   onClick={() => setEditData(null)}
//                 >
//                   रद्द
//                 </button>

//                 <button
//                   type="submit"
//                   className="bg-green-600 text-white px-4 py-2 rounded"
//                 >
//                   अपडेट
//                 </button>
//               </div>
//             </form>
//           </div>
//         )}


//       </div>
//     </div>
//   );
// };

// export default AddNews;
