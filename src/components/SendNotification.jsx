import React, { useState } from "react";
import { useSendNotificationMutation } from "../redux/AuthApi";
import { toast } from "react-hot-toast";

const SendNotification = () => {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [image, setImage] = useState(null);

  const [sendNotification, { isLoading }] = useSendNotificationMutation();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title || !body) {
      toast.error("Title and body are required");
      return;
    }

    const formData = new FormData();
    formData.append("title", title);
    formData.append("body", body);
    if (image) {
      formData.append("image", image);
    }

    try {
      await sendNotification(formData).unwrap();
      toast.success("Notification sent successfully!");
      setTitle("");
      setBody("");
      setImage(null);
    } catch (err) {
      // console.error(err);
      toast.error("Failed to send notification");
    }
  };

  return (
    <div className="p-6 max-w-xl mx-auto bg-white shadow rounded font-tiro">
      <h2 className="text-lg font-semibold mb-4 text-center">📢 Send Firebase Notification</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Notification Title"
          className="w-full border px-3 py-2 rounded"
          required
        />
        <textarea
          value={body}
          onChange={(e) => setBody(e.target.value)}
          placeholder="Notification Body"
          className="w-full border px-3 py-2 rounded h-28"
          required
        />
        <input
          type="file"
          accept="image/*"
          onChange={(e) => setImage(e.target.files[0])}
          className="text-sm"
        />
        <button
          type="submit"
          disabled={isLoading}
          className="bg-[#0f1e36] w-full text-white py-2 rounded hover:bg-[#12294a] disabled:opacity-50"
        >
          {isLoading ? "Sending..." : "Send Notification"}
        </button>
      </form>
    </div>
  );
};

export default SendNotification;
