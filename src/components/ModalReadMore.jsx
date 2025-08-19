import { useState, useEffect } from "react";
import { IoClose } from "react-icons/io5";
import DOMPurify from "dompurify";
import ReactQuill from "react-quill";
import 'react-quill/dist/quill.snow.css';

const quillModules = {
  toolbar: [
    ['bold', 'italic', 'underline'],
    [{ list: 'ordered' }, { list: 'bullet' }],
    ['link', 'image'],
  ],
};

const htmlToPlainText = (html) => {
  const clean = DOMPurify.sanitize(html || "", { ALLOWED_TAGS: [], ALLOWED_ATTR: [] });
  const tempDiv = document.createElement("div");
  tempDiv.innerHTML = clean;
  return tempDiv.textContent || tempDiv.innerText || "";
};

const getLastYouTubeEmbedUrl = (html) => {
  const regex = /https:\/\/(?:www\.)?(?:youtube\.com\/watch\?v=|youtu\.be\/)([a-zA-Z0-9_-]{11})/g;
  let match;
  let lastMatch;
  while ((match = regex.exec(html)) !== null) {
    lastMatch = match[1];
  }
  return lastMatch ? `https://www.youtube.com/embed/${lastMatch}` : null;
};

const ModalReadMore = ({ news, onClose, editable = false, onSave }) => {
  const [formData, setFormData] = useState({
    MainHeadline: news?.MainHeadline || "",
    Subheadline: news?.Subheadline || "",
    Description: news?.Description || "",
    image: news?.image || "",
  });

  const [plainTextDescription, setPlainTextDescription] = useState("");
  useEffect(() => {
    setFormData({
      MainHeadline: news?.MainHeadline || "",
      Subheadline: news?.Subheadline || "",
      Description: news?.Description || "",
      image: news?.image || "",
    });

    const convertedText = htmlToPlainText(news?.Description || "");
    setPlainTextDescription(convertedText);
  }, [news]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleQuillChange = (value) => {
    setFormData((prev) => ({ ...prev, Description: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSave) onSave({ ...formData });
  };

  const isVideo = (url) => /\.(mp4|webm|ogg)$/i.test(url);

  const embedUrl = getLastYouTubeEmbedUrl(formData.Description);


  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center font-tiro">
      <div className="absolute inset-0 bg-black opacity-40" onClick={onClose} />
      <div
        className="relative bg-white p-6 rounded-lg shadow-xl z-10 w-[600px] h-[500px] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          className="absolute top-3 right-3 text-gray-600 hover:text-black"
          onClick={onClose}
        >
          <IoClose size={20} />
        </button>

        <form onSubmit={handleSubmit} className="space-y-3">
          {/* Main Headline */}
          {editable ? (
            <input
              type="text"
              name="MainHeadline"
              value={formData.MainHeadline}
              onChange={handleChange}
              className="w-full border px-3 py-2 rounded"
              required
            />
          ) : (
            <h2 className="text-lg font-bold text-black">{news?.MainHeadline}</h2>
          )}

          {/* Subheadline */}
          {editable ? (
            <input
              type="text"
              name="Subheadline"
              value={formData.Subheadline}
              onChange={handleChange}
              className="w-full border px-3 py-2 rounded"
            />
          ) : (
            <p className="text-sm text-gray-600">{news?.Subheadline}</p>
          )}

          {/* Image or Video */}
          {editable ? (
            <>
              <input
                type="text"
                name="image"
                value={formData.image}
                onChange={handleChange}
                className="w-full border px-3 py-2 rounded"
                placeholder="Image or Video URL"
              />
              {formData.image && (
                isVideo(formData.image) ? (
                  <video
                    src={formData.image}
                    controls
                    className="rounded-lg w-full h-80 object-cover"
                  />
                ) : (
                  <img
                    src={formData.image}
                    alt="preview"
                    className="rounded-lg w-full h-80 object-cover"
                  />
                )
              )}
            </>
          ) : (
            news?.image &&
            (isVideo(news.image) ? (
              <video
                src={news.image}
                controls
                className="rounded-lg w-full h-80 object-cover"
              />
            ) : (
              <img
                src={news.image}
                alt={news.MainHeadline}
                className="rounded-lg w-full h-80 object-cover"
              />
            ))
          )}

          {/* Description */}
          {editable ? (
            <div>
              <label className="block mb-1 text-sm font-medium">Description</label>
              <ReactQuill
                theme="snow"
                value={formData.Description}
                onChange={handleQuillChange}
                modules={quillModules}
                className="bg-white"
              />
            </div>
          ) : (
            <div className="space-y-2">
              <div
                className="text-sm text-black"
                dangerouslySetInnerHTML={{
                  __html: formData.Description.replace(
                    /https:\/\/(?:www\.)?(?:youtube\.com\/watch\?v=|youtu\.be\/)[a-zA-Z0-9_-]{11}(?:\?[^<\s]*)?/g,
                    ''
                  )
                }}
              ></div>

              {embedUrl && (
                <div className="aspect-video w-full">
                  <iframe
                    width="100%"
                    height="100%"
                    src={embedUrl}
                    title="YouTube video"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                </div>
              )}
            </div>
          )}

          {/* Updated Date */}
          {!editable && news?.date && (
            <p className="text-xs text-gray-500 mt-2">
              Updated on:{" "}
              {new Date(news.date).toLocaleDateString("en-GB", {
                day: "2-digit",
                month: "short",
                year: "numeric",
              })}
            </p>
          )}

          {/* Submit Button */}
          {editable && (
            <button
              type="submit"
              className="w-full bg-[#0f1e36] text-white py-2 rounded"
            >
              Save Changes
            </button>
          )}
        </form>
      </div>
    </div>
  );
};

export default ModalReadMore;
