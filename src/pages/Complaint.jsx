import React, { useState } from "react";
import { useSubmitComplaintMutation } from "../redux/complaintsApi";

const Complaint = () => {
  const [formData, setFormData] = useState({
    name: "",
    contact: "",
    email: "",
    district: "",
    taluka: "",
    village: "",
    street: "",
    houseNo: "",
    otherInfo: "",
    complaint: "",
    department: "",
  });

  const [submitComplaint, { isLoading, isSuccess, isError, error }] =
    useSubmitComplaintMutation();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await submitComplaint(formData).unwrap();
      alert("तक्रार यशस्वीरित्या नोंदवली गेली आहे");

      setFormData({
        name: "",
        contact: "",
        email: "",
        district: "",
        taluka: "",
        village: "",
        street: "",
        houseNo: "",
        otherInfo: "",
        complaint: "",
        department: "",
      });
    } catch (err) {
      console.error("Submission error:", err);
      alert("त्रुटी: तक्रार नोंदवता आली नाही");
    }
  };

  return (
    <div className="flex justify-center items-center bg-gradient-to-br from-orange-50 to-orange-100 font-tiro px-4 py-6 overflow-hidden">
      <div className="bg-white shadow-2xl rounded-2xl p-6 w-full max-w-5xl border border-orange-200 overflow-y-auto max-h-[56vh]">
        <h2 className="text-3xl font-bold text-center text-orange-600 mb-6">
          तक्रार नोंदणी फॉर्म
        </h2>

        <form className="space-y-6" onSubmit={handleSubmit}>
          {/* नाव */}
          <div>
            <label className="block text-gray-800 font-medium mb-2">नाव</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="पूर्ण नाव लिहा"
              className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-orange-500"
              required
            />
          </div>

          {/* संपर्क */}
          <div>
            <label className="block text-gray-800 font-medium mb-2">संपर्क</label>
            <input
              type="tel"
              name="contact"
              value={formData.contact}
              onChange={handleChange}
              placeholder="मोबाईल क्रमांक"
              className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-orange-500"
              required
            />
          </div>

          {/* ईमेल */}
          <div>
            <label className="block text-gray-800 font-medium mb-2">ईमेल</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="ईमेल लिहा"
              className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-orange-500"
            />
          </div>

          {/* जिल्हा */}
          <div>
            <label className="block text-gray-800 font-medium mb-2">जिल्हा</label>
            <input
              type="text"
              name="district"
              value={formData.district}
              onChange={handleChange}
              placeholder="जिल्हा लिहा"
              className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-orange-500"
              required
            />
          </div>

          {/* तालुका */}
          <div>
            <label className="block text-gray-800 font-medium mb-2">तालुका</label>
            <input
              type="text"
              name="taluka"
              value={formData.taluka}
              onChange={handleChange}
              placeholder="तालुका लिहा"
              className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-orange-500"
              required
            />
          </div>

          {/* गाव */}
          <div>
            <label className="block text-gray-800 font-medium mb-2">गाव</label>
            <input
              type="text"
              name="village"
              value={formData.village}
              onChange={handleChange}
              placeholder="गाव लिहा"
              className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-orange-500"
              required
            />
          </div>

          {/* रस्ता / मोहल्ला */}
          <div>
            <label className="block text-gray-800 font-medium mb-2">रस्ता / मोहल्ला</label>
            <input
              type="text"
              name="street"
              value={formData.street}
              onChange={handleChange}
              placeholder="रस्ता किंवा मोहल्ला"
              className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-orange-500"
            />
          </div>

          {/* घर क्रमांक */}
          <div>
            <label className="block text-gray-800 font-medium mb-2">घर क्रमांक</label>
            <input
              type="text"
              name="houseNo"
              value={formData.houseNo}
              onChange={handleChange}
              placeholder="घर क्रमांक"
              className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-orange-500"
            />
          </div>

          {/* इतर माहिती */}
          <div>
            <label className="block text-gray-800 font-medium mb-2">इतर माहिती</label>
            <textarea
              name="otherInfo"
              rows="3"
              value={formData.otherInfo}
              onChange={handleChange}
              placeholder="अतिरिक्त माहिती"
              className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-orange-500"
            ></textarea>
          </div>

          {/* तक्रार */}
          <div>
            <label className="block text-gray-800 font-medium mb-2">तक्रार</label>
            <textarea
              name="complaint"
              rows="4"
              value={formData.complaint}
              onChange={handleChange}
              placeholder="तक्रार लिहा"
              className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-orange-500"
              required
            ></textarea>
          </div>

          {/* विभाग */}
          <div>
            <label className="block text-gray-800 font-medium mb-2">विभाग</label>
            <select
              name="department"
              value={formData.department}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-orange-500"
              required
            >
              <option value="">विभाग निवडा</option>
              <option value="ग्रामीण विकास">ग्रामीण विकास</option>
              <option value="आरोग्य">आरोग्य</option>
              <option value="शिक्षण">शिक्षण</option>
              <option value="पाणीपुरवठा">पाणीपुरवठा</option>
              <option value="पोलीस विभाग">पोलीस विभाग</option>
              <option value="महानगरपालिका">महानगरपालिका</option>
              <option value="इतर">इतर</option>
            </select>
          </div>

          <div className="text-center">
            <button
              type="submit"
              className="bg-orange-600 hover:bg-orange-700 text-white font-semibold px-8 py-3 rounded-lg transition-all duration-200"
              disabled={isLoading}
            >
              {isLoading ? "सबमिट करत आहे..." : "तक्रार नोंदवा"}
            </button>
          </div>
        </form>

        {isError && (
          <p className="text-red-600 mt-4">त्रुटी: {error?.data?.message || error?.error}</p>
        )}
        {isSuccess && (
          <p className="text-green-600 mt-4">तक्रार यशस्वीरित्या नोंदवली गेली आहे.</p>
        )}
      </div>
    </div>
  );
};

export default Complaint;
