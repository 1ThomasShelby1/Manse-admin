import React, { useState } from "react";
import {
  FaUser,
  FaPhone,
  FaEnvelope,
  FaHome,
  FaMapMarkerAlt,
  FaInfoCircle,
  FaBusinessTime,
} from "react-icons/fa";

const AddBlogs = () => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    district: "नाशिक",
    taluka: "",
    village: "",
    street: "",
    houseNo: "",
    info: "",
    complaint: "",
    department: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
    alert("तक्रार यशस्वीरीत्या नोंदवली गेली आहे ✅");
  };

  return (
    <div className=" bg-gradient-to-br from-orange-100 to-orange-50 flex items-center justify-center p-6">
      <div className="bg-white shadow-2xl rounded-2xl p-8 w-full border border-orange-200 max-h-[67vh] overflow-y-auto scrollbar-thin scrollbar-thumb-orange-400 scrollbar-track-orange-100">
        <h2 className="text-3xl font-bold text-orange-600 mb-6 text-center">
          📝 तक्रार नोंदणी फॉर्म
        </h2>

        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 md:grid-cols-2 gap-5"
        >
          {/* Person Name */}
          <div>
            <label className="block text-gray-700 mb-1">व्यक्तीचे नाव</label>
            <div className="flex items-center border rounded-lg px-3">
              <FaUser className="text-orange-500" />
              <input
                type="text"
                name="name"
                placeholder="तुमचं नाव लिहा"
                className="w-full p-2 outline-none"
                onChange={handleChange}
                required
              />
            </div>
          </div>

          {/* Phone */}
          <div>
            <label className="block text-gray-700 mb-1">संपर्क क्रमांक</label>
            <div className="flex items-center border rounded-lg px-3">
              <FaPhone className="text-orange-500" />
              <input
                type="tel"
                name="phone"
                placeholder="९८xxxxxxxx"
                className="w-full p-2 outline-none"
                onChange={handleChange}
                required
              />
            </div>
          </div>

          {/* Email */}
          <div>
            <label className="block text-gray-700 mb-1">ईमेल</label>
            <div className="flex items-center border rounded-lg px-3">
              <FaEnvelope className="text-orange-500" />
              <input
                type="email"
                name="email"
                placeholder="yourname@gmail.com"
                className="w-full p-2 outline-none"
                onChange={handleChange}
              />
            </div>
          </div>

          {/* District */}
          <div>
            <label className="block text-gray-700 mb-1">जिल्हा</label>
            <input
              type="text"
              name="district"
              value="नाशिक"
              readOnly
              className="w-full p-2 border rounded-lg bg-gray-100"
            />
          </div>

          {/* Taluka */}
          <div>
            <label className="block text-gray-700 mb-1">तालुका</label>
            <select
              name="taluka"
              className="w-full p-2 border rounded-lg"
              onChange={handleChange}
              required
            >
              <option value="">-- निवडा --</option>
              <option value="निफाड">निफाड</option>
              <option value="सिन्नर">सिन्नर</option>
              <option value="दिंडोरी">दिंडोरी</option>
              <option value="येवला">येवला</option>
              <option value="इगतपुरी">इगतपुरी</option>
              <option value="नाशिक">नाशिक</option>
            </select>
          </div>

          {/* Village */}
          <div>
            <label className="block text-gray-700 mb-1">गाव</label>
            <select
              name="village"
              className="w-full p-2 border rounded-lg"
              onChange={handleChange}
              required
            >
              <option value="">-- निवडा --</option>
              <option value="गाव१">गाव १</option>
              <option value="गाव२">गाव २</option>
              <option value="गाव३">गाव ३</option>
            </select>
          </div>

          {/* Street */}
          <div>
            <label className="block text-gray-700 mb-1">रस्ता / मोहल्ला</label>
            <div className="flex items-center border rounded-lg px-3">
              <FaMapMarkerAlt className="text-orange-500" />
              <input
                type="text"
                name="street"
                placeholder="उदा. गांधी रोड"
                className="w-full p-2 outline-none"
                onChange={handleChange}
              />
            </div>
          </div>

          {/* House Number */}
          <div>
            <label className="block text-gray-700 mb-1">घर क्रमांक</label>
            <div className="flex items-center border rounded-lg px-3">
              <FaHome className="text-orange-500" />
              <input
                type="text"
                name="houseNo"
                placeholder="उदा. १२३"
                className="w-full p-2 outline-none"
                onChange={handleChange}
              />
            </div>
          </div>

          {/* Other Info */}
          <div className="md:col-span-2">
            <label className="block text-gray-700 mb-1">इतर माहिती</label>
            <div className="flex items-start border rounded-lg px-3">
              <FaInfoCircle className="text-orange-500 mt-2" />
              <textarea
                name="info"
                rows="2"
                placeholder="इतर संबंधित माहिती लिहा..."
                className="w-full p-2 outline-none"
                onChange={handleChange}
              ></textarea>
            </div>
          </div>

          {/* Complaint */}
          <div className="md:col-span-2">
            <label className="block text-gray-700 mb-1">तक्रार</label>
            <textarea
              name="complaint"
              rows="3"
              placeholder="आपली तक्रार येथे लिहा..."
              className="w-full p-2 border rounded-lg outline-none"
              onChange={handleChange}
              required
            ></textarea>
          </div>

          {/* Department */}
          <div className="md:col-span-2">
            <label className="block text-gray-700 mb-1">विभाग</label>
            <div className="flex items-center border rounded-lg px-3">
              <FaBusinessTime className="text-orange-500" />
              <input
                type="text"
                name="department"
                placeholder="उदा. पाणीपुरवठा, रस्ता, स्वच्छता इ."
                className="w-full p-2 outline-none"
                onChange={handleChange}
              />
            </div>
          </div>

          {/* Submit */}
          <div className="md:col-span-2 text-center mt-4">
            <button
              type="submit"
              className="bg-orange-600 hover:bg-orange-700 text-white font-semibold px-8 py-3 rounded-lg shadow-md transition-all"
            >
              सबमिट करा
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddBlogs;
