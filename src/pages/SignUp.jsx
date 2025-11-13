import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useLoginMutation } from "../redux/AuthApi.js";
import { useDispatch } from "react-redux";
import { setCredentials } from "../redux/authSlice";
import a from "/MNS-flag-rajmudra.png";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [login] = useLoginMutation();

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      toast.error("Please enter both email and password");
      return;
    }

    try {
      setLoading(true);
      const res = await login({ email, password }).unwrap();
      toast.success("Login successful!");

      // Save token + email in Redux
      dispatch(setCredentials({ token: res.token, email: res.email }));

      navigate("/", { replace: true });
    } catch (error) {
      const errMsg = error?.data?.error || "Invalid credentials";
      toast.error(errMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex h-screen font-tiro max-w-screen-xl mx-auto">
      {/* Left side design */}
      <div className="relative flex-1 bg-[#f47311] hidden lg:flex">
        <div className="absolute inset-0">
          <svg className="w-full h-full" xmlns={a} fill="none">
            <circle cx="2%" cy="82%" r="220" stroke="#FFFFFF40" strokeWidth="2" />
            <circle cx="9%" cy="100%" r="220" stroke="#FFFFFF40" strokeWidth="2" />
            <circle cx="95%" cy="10%" r="220" stroke="#FFFFFF40" strokeWidth="2" />
            <circle cx="78%" cy="-9%" r="220" stroke="#FFFFFF40" strokeWidth="2" />
          </svg>
        </div>
        <div className="absolute inset-0 flex items-center justify-center">
          <img src={a} alt="MNS Logo" className="w-72 h-auto" />
        </div>
      </div>

      {/* Login Form */}
      <div className="w-full max-w-md flex flex-col justify-center items-center bg-white px-6 sm:px-10 py-12 mx-auto">
        <h1 className="text-4xl font-bold text-[#E60023] mb-6">
          महाराष्ट्र नवनिर्माण सेना
        </h1>
        <h2 className="text-2xl font-normal text-[#f47311] mb-12">
          ADMIN LOGIN
        </h2>

        <form onSubmit={handleLogin} className="w-full space-y-6">
          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full h-12 px-4 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#12294A]"
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full h-12 px-4 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#12294A]"
            required
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full h-12 bg-[#f47311] text-white rounded-full flex items-center justify-center"
          >
            {loading ? (
              <span className="loader ease-linear border-t-2 border-white rounded-full w-5 h-5 animate-spin" />
            ) : (
              "Login"
            )}
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;
