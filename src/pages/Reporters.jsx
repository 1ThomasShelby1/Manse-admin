import React, { useState } from 'react';
import toast from 'react-hot-toast';

const Reporters = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleUpdate = async (e) => {
    e.preventDefault();

    if (!email && !password) {
      toast.error('कृपया ईमेल किंवा पासवर्ड अपडेट करा');
      return;
    }

    try {
      setLoading(true);
      const token = localStorage.getItem('token');
      if (!token) {
        toast.error('कृपया पुन्हा लॉगिन करा');
        return;
      }

      const res = await fetch('http://localhost:5000/api/users/update', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'अपडेट करण्यात अयशस्वी');
      }

      toast.success('ईमेल आणि पासवर्ड यशस्वीरित्या अपडेट झाले!');
      setEmail('');
      setPassword('');
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-[70vh] bg-gradient-to-br from-orange-50 to-orange-100 font-tiro px-4">
      <div className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-md">
        <h2 className="text-3xl font-bold text-center text-[#E60023] mb-6">
          ईमेल आणि पासवर्ड अपडेट करा
        </h2>

        <form onSubmit={handleUpdate} className="space-y-5">
          <div>
            <label className="block text-gray-700 text-sm mb-2">नवीन ईमेल</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="नवीन ईमेल प्रविष्ट करा"
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#f47311] outline-none"
            />
          </div>

          <div>
            <label className="block text-gray-700 text-sm mb-2">नवीन पासवर्ड</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="नवीन पासवर्ड प्रविष्ट करा"
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#f47311] outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#f47311] text-white py-2 rounded-full text-lg hover:bg-[#e0660f] transition"
          >
            {loading ? 'अपडेट करत आहे...' : 'बदल जतन करा'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Reporters;
