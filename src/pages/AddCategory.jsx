import React, { useState } from "react";
import { FaCalendarAlt, FaMapMarkerAlt, FaImage, FaInfoCircle, FaHeading } from "react-icons/fa";

const AddCategory = () => {
  const [formData, setFormData] = useState({
    title: "",
    date: "",
    location: "",
    description: "",
    mainPhoto: null,
    eventPhotos: [],
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleMainPhoto = (e) => {
    setFormData({ ...formData, mainPhoto: e.target.files[0] });
  };

  const handleEventPhotos = (e) => {
    setFormData({ ...formData, eventPhotos: Array.from(e.target.files) });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
    alert("कार्यक्रम यशस्वीरीत्या नोंदवला गेला आहे ✅");
  };

  return (
    <div className="flex justify-center items-center bg-gradient-to-br from-orange-50 to-orange-100 font-tiro px-4 py-6 overflow-hidden">
      <div className=" bg-white shadow-2xl rounded-2xl p-6 w-full max-w-3xl border border-orange-200 overflow-y-auto max-h-[65vh]">
        <h2 className="text-3xl font-bold text-orange-600 mb-6 text-center">
          📅 कार्यक्रम नोंदणी फॉर्म
        </h2>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-5">
          {/* Event Title */}
          <div>
            <label className="block text-gray-700 mb-1">
              Event Title (शीर्षक)
            </label>
            <div className="flex items-center border rounded-lg px-3">
              <FaHeading className="text-orange-500" />
              <input
                type="text"
                name="title"
                placeholder="Enter event title"
                className="w-full p-2 outline-none"
                onChange={handleChange}
                required
              />
            </div>
          </div>

          {/* Date */}
          <div>
            <label className="block text-gray-700 mb-1">Date (दिनांक)</label>
            <div className="flex items-center border rounded-lg px-3">
              <FaCalendarAlt className="text-orange-500" />
              <input
                type="date"
                name="date"
                className="w-full p-2 outline-none"
                onChange={handleChange}
                required
              />
            </div>
          </div>

          {/* Location */}
          <div>
            <label className="block text-gray-700 mb-1">
              Location (ठिकाण)
            </label>
            <div className="flex items-center border rounded-lg px-3">
              <FaMapMarkerAlt className="text-orange-500" />
              <input
                type="text"
                name="location"
                placeholder="Enter event location"
                className="w-full p-2 outline-none"
                onChange={handleChange}
                required
              />
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-gray-700 mb-1">
              Description (माहिती)
            </label>
            <div className="flex items-start border rounded-lg px-3">
              <FaInfoCircle className="text-orange-500 mt-2" />
              <textarea
                name="description"
                rows="3"
                placeholder="Enter event details..."
                className="w-full p-2 outline-none"
                onChange={handleChange}
                required
              ></textarea>
            </div>
          </div>

          {/* Main Photo */}
          <div>
            <label className="block text-gray-700 mb-1">
              Main Photo (मुख्य फोटो)
            </label>
            <div className="flex items-center gap-3">
              <label className="cursor-pointer flex items-center gap-2 bg-orange-600 text-white px-4 py-2 rounded-lg shadow-md hover:bg-orange-700 transition-all">
                <FaImage /> Choose Main Image
                <input
                  type="file"
                  accept="image/*"
                  name="mainPhoto"
                  className="hidden"
                  onChange={handleMainPhoto}
                />
              </label>
              <span className="text-sm text-gray-600">
                {formData.mainPhoto ? formData.mainPhoto.name : "No file chosen"}
              </span>
            </div>
          </div>

          {/* Upload 6 Event Photos */}
          <div>
            <label className="block text-gray-700 mb-1">
              Upload 6 Event Photos (६ फोटो अपलोड करा)
            </label>
            <div className="flex flex-wrap gap-2">
              <input
                type="file"
                accept="image/*"
                multiple
                onChange={handleEventPhotos}
                className="border border-orange-300 rounded-lg p-2 w-full md:w-auto"
              />
            </div>
            {formData.eventPhotos.length > 0 && (
              <p className="text-sm text-gray-600 mt-1">
                {formData.eventPhotos.length} फोटो निवडले आहेत
              </p>
            )}
          </div>

          {/* Submit */}
          <div className="text-center mt-4">
            <button
              type="submit"
              className="bg-orange-600 hover:bg-orange-700 text-white font-semibold px-8 py-3 rounded-lg shadow-md transition-all"
            >
              Submit Event
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddCategory;
