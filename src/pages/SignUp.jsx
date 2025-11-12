import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useSendOtpMutation, useVerifyOtpMutation } from '../redux/AuthApi';
import a from '/MNS-flag-rajmudra.png';

function SignUp({ mode = 'login' }) {
  const [contactNo, setContactNo] = useState('');
  const [otp, setOtp] = useState(['', '', '', '']);
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const otpRefs = useRef([]);
  const navigate = useNavigate();

  const [sendOtp] = useSendOtpMutation();
  const [verifyOtp] = useVerifyOtpMutation();

  const handleSendOtp = async (e) => {
    e.preventDefault();
    if (!contactNo.trim()) {
      toast.error("Contact number is required.");
      return;
    }

    try {
      setLoading(true);
      const res = await sendOtp({ contactNo, isLogin: mode === 'login' }).unwrap();
      if (res.message?.toLowerCase().includes('otp')) {
        toast.success("OTP has been sent!");
        setStep(2);
        otpRefs.current[0]?.focus();
      }
    } catch (error) {
      const errorMessage = error?.data?.error || "Failed to send OTP.";
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    const otpCode = otp.join('');
    if (otp.includes('') || otpCode.length !== 4) {
      toast.error("Please enter all 4 digits of the OTP.");
      return;
    }

    try {
      setLoading(true);
      const res = await verifyOtp({ contactNo, otp: otpCode, isLogin: mode === 'login' }).unwrap();
      toast.success("OTP verified!");
      localStorage.setItem('token', res.token ?? "");
      navigate('/', { replace: true });
    } catch (error) {
      const errorMessage = error?.data?.error || "OTP verification failed!";
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const handleResendOtp = async () => {
    try {
      setLoading(true);
      await sendOtp({ contactNo, isLogin: mode === 'login' }).unwrap();
      toast.success("OTP resent!");
      setOtp(['', '', '', '']);
      otpRefs.current[0]?.focus();
    } catch (error) {
      const errorMessage = error?.data?.error || "Resend OTP failed.";
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const handleOtpChange = (e, i) => {
    const value = e.target.value;
    if (!/^\d?$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[i] = value;
    setOtp(newOtp);
    if (value && i < 3) otpRefs.current[i + 1]?.focus();
  };

  const handleOtpKeyDown = (e, i) => {
    if (e.key === 'Backspace') {
      if (otp[i]) {
        const newOtp = [...otp];
        newOtp[i] = '';
        setOtp(newOtp);
      } else if (i > 0) {
        otpRefs.current[i - 1]?.focus();
      }
    }
  };

  return (
    <div className="flex h-screen font-tiro max-w-screen-xl mx-auto">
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
          <img src={a} alt="Newspaper" className="w-72 h-auto" />
        </div>
      </div>

      <div className="w-full max-w-md flex flex-col justify-center items-center bg-white px-6 sm:px-10 py-12 mx-auto">
        <h1 className="text-4xl font-bold text-[#E60023] mb-6">महाराष्ट्र नवनिर्माण सेना</h1>
        <h2 className="text-2xl font-normal text-[#f47311] mb-12">LOGIN</h2>

        <form onSubmit={step === 1 ? handleSendOtp : handleVerifyOtp} className="w-full space-y-6">
          <input
            type="text"
            placeholder="Contact Number"
            value={contactNo}
            onChange={(e) => setContactNo(e.target.value)}
            className="w-full h-12 px-4 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#12294A]"
            required
            disabled={step === 2}
          />

          {step === 2 && (
            <div>
              <label className="text-sm">Enter OTP</label>
              <div className="flex space-x-5 mt-2">
                {otp.map((digit, i) => (
                  <input
                    key={i}
                    type="text"
                    inputMode="numeric"
                    maxLength={1}
                    value={digit}
                    ref={(el) => (otpRefs.current[i] = el)}
                    onChange={(e) => handleOtpChange(e, i)}
                    onKeyDown={(e) => handleOtpKeyDown(e, i)}
                    className="w-12 h-12 text-center border-2 border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#0F2248] text-lg"
                  />
                ))}
              </div>
              <div className="text-right mt-2">
                <button type="button" onClick={handleResendOtp} className="text-blue-600 hover:underline text-sm">
                  Resend OTP
                </button>
              </div>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full h-12 bg-[#f47311] text-white rounded-full flex items-center justify-center"
          >
            {loading ? (
              <span className="loader ease-linear border-t-2 border-white rounded-full w-5 h-5 animate-spin" />
            ) : (
              step === 1 ? 'Send OTP' : 'Login'
            )}
          </button>
        </form>
      </div>
    </div>
  );
}

export default SignUp;
