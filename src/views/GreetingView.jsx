import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';

// ======================================================
// 🌐 PRODUCTION BACKEND
// ======================================================
const API_BASE_URL =
  import.meta.env.VITE_API_URL ||
  'https://aaradhya-backend-6e1e.onrender.com';

export default function GreetingView() {
  const navigate = useNavigate();
  const videoRef = useRef(null);

  // ====================================================
  // 🔐 AUTH STATES
  // ====================================================
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [isLogin, setIsLogin] = useState(true);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: ''
  });

  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // ====================================================
  // 🎬 VIDEO AUDIO STATE
  // ====================================================
  const [isMuted, setIsMuted] = useState(true);

  // ====================================================
  // 🎬 CONTROL VIDEO AUDIO
  // ====================================================
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = isMuted;
    }
  }, [isMuted]);

  // ====================================================
  // 🔑 CHECK EXISTING LOGIN
  // ====================================================
  useEffect(() => {
    const token = localStorage.getItem('token');

    if (token) {
      navigate('/home', { replace: true });
    }
  }, [navigate]);

  // ====================================================
  // 📝 HANDLE INPUT CHANGE
  // ====================================================
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));

    // Remove previous error while typing
    if (error) {
      setError('');
    }
  };

  // ====================================================
  // 🔐 LOGIN / REGISTER
  // ====================================================
  const handleSubmit = async (e) => {
    e.preventDefault();

    setError('');
    setLoading(true);

    const endpoint = isLogin
      ? '/login'
      : '/register';

    try {
      console.log(
        '🔐 Auth request:',
        `${API_BASE_URL}/api/auth${endpoint}`
      );

      const response = await fetch(
        `${API_BASE_URL}/api/auth${endpoint}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(formData)
        }
      );

      // ==================================================
      // 📦 READ RESPONSE
      // ==================================================
      let data = {};

      try {
        data = await response.json();
      } catch {
        data = {};
      }

      // ==================================================
      // ❌ SERVER ERROR
      // ==================================================
      if (!response.ok) {
        throw new Error(
          data.message ||
          `Request failed with status ${response.status}`
        );
      }

      // ==================================================
      // ✅ LOGIN SUCCESS
      // ==================================================
      if (isLogin) {
        if (!data.token) {
          throw new Error(
            'Login successful, but authentication token was not received.'
          );
        }

        localStorage.setItem(
          'token',
          data.token
        );

        if (data.user?.name) {
          localStorage.setItem(
            'userName',
            data.user.name
          );
        }

        if (data.user?.email) {
          localStorage.setItem(
            'userEmail',
            data.user.email
          );
        }

        // Close modal
        setShowAuthModal(false);

        // Reset form
        setFormData({
          name: '',
          email: '',
          password: ''
        });

        // Go to Home
        window.location.href = '/home';

        return;
      }

      // ==================================================
      // ✅ REGISTER SUCCESS
      // ==================================================
      alert(
        'Registration Successful! Please login to continue. 🙏'
      );

      setIsLogin(true);

      setFormData({
        name: '',
        email: formData.email,
        password: ''
      });

      setError('');

    } catch (err) {

      console.error(
        '❌ Authentication Error:',
        err
      );

      setError(
        err.message ||
        'Something went wrong. Please try again.'
      );

    } finally {

      setLoading(false);

    }
  };

  // ====================================================
  // 🔓 OPEN LOGIN
  // ====================================================
  const openLogin = () => {
    setShowAuthModal(true);
    setIsLogin(true);
    setError('');
    setIsMuted(true);
  };

  // ====================================================
  // 🔄 SWITCH LOGIN / REGISTER
  // ====================================================
  const switchAuthMode = () => {
    setIsLogin((prev) => !prev);
    setError('');

    setFormData((prev) => ({
      ...prev,
      password: ''
    }));
  };

  // ====================================================
  // ❌ CLOSE MODAL
  // ====================================================
  const closeModal = () => {
    if (loading) return;

    setShowAuthModal(false);
    setError('');

    setFormData({
      name: '',
      email: '',
      password: ''
    });
  };

  // ====================================================
  // 🎨 UI
  // ====================================================
  return (
    <div className="min-h-screen relative flex items-center justify-center bg-black overflow-hidden font-sans">

      {/* ==================================================
          🎬 VIDEO BACKGROUND
      ================================================== */}
      <div className="absolute inset-0 z-0">

        <video
          ref={videoRef}
          autoPlay
          loop
          muted={isMuted}
          playsInline
          preload="auto"
          className="w-full h-full object-cover"
        >
          <source
            src="/Aaradhya_Cute_Baby_Greeting_10sec.mp4"
            type="video/mp4"
          />

          <img
            src="https://images.unsplash.com/photo-1599839619722-39751411ea63?q=80&w=1920"
            alt="Temple Background"
            className="w-full h-full object-cover"
          />
        </video>

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/50 pointer-events-none"></div>

        {/* Bottom Gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/70 pointer-events-none"></div>

      </div>

      {/* ==================================================
          🧭 TOP NAVIGATION
      ================================================== */}
      <div
        className="
          absolute
          top-0
          left-0
          w-full
          p-6
          flex
          justify-between
          items-center
          z-20
        "
      >

        {/* 🔊 MUTE BUTTON */}
        <button
          type="button"
          onClick={() =>
            setIsMuted((prev) => !prev)
          }
          className="
            bg-black/50
            hover:bg-black/70
            text-white
            w-12
            h-12
            rounded-full
            flex
            items-center
            justify-center
            text-xl
            backdrop-blur-md
            border
            border-white/20
            transition-all
            shadow-lg
            hover:scale-105
          "
          title={
            isMuted
              ? 'Unmute Audio'
              : 'Mute Audio'
          }
          aria-label={
            isMuted
              ? 'Unmute Audio'
              : 'Mute Audio'
          }
        >
          {isMuted ? '🔇' : '🔊'}
        </button>

        {/* 🔐 LOGIN BUTTON */}
        <button
          type="button"
          onClick={openLogin}
          className="
            bg-amber-600/90
            hover:bg-amber-500
            text-white
            px-6
            py-2.5
            rounded-full
            font-bold
            transition-all
            shadow-lg
            hover:shadow-[0_0_20px_rgba(245,158,11,0.5)]
            flex
            items-center
            gap-2
            backdrop-blur-sm
            border
            border-amber-500/50
          "
        >
          <span>🔒</span>
          Login
        </button>

      </div>

      {/* ==================================================
          🔐 AUTH MODAL
      ================================================== */}
      {showAuthModal && (

        <div
          className="
            fixed
            inset-0
            z-50
            flex
            items-center
            justify-center
            p-4
            bg-black/80
            backdrop-blur-md
          "
        >

          {/* Modal */}
          <div
            className="
              bg-white
              w-full
              max-w-md
              rounded-3xl
              shadow-2xl
              overflow-hidden
              relative
              border
              border-gray-200
            "
          >

            {/* ❌ CLOSE BUTTON */}
            <button
              type="button"
              onClick={closeModal}
              disabled={loading}
              className="
                absolute
                top-4
                right-4
                text-gray-400
                hover:text-gray-800
                bg-gray-100
                hover:bg-gray-200
                p-2
                rounded-full
                transition-colors
                z-10
                disabled:opacity-50
              "
              aria-label="Close authentication modal"
            >

              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >

                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M6 18L18 6M6 6l12 12"
                />

              </svg>

            </button>

            <div className="p-8">

              {/* ==================================================
                  HEADER
              ================================================== */}
              <div className="text-center mb-8">

                <span className="text-4xl mb-2 block">
                  🛕
                </span>

                <h2
                  className="
                    text-3xl
                    font-extrabold
                    text-gray-900
                  "
                >
                  {isLogin
                    ? 'Welcome Back'
                    : 'Begin Journey'}
                </h2>

                <p
                  className="
                    mt-2
                    text-gray-500
                    text-sm
                  "
                >
                  {isLogin
                    ? 'Sign in to access your spiritual itinerary.'
                    : 'Register to save your favorite temples & aartis.'}
                </p>

              </div>

              {/* ==================================================
                  ERROR MESSAGE
              ================================================== */}
              {error && (

                <div
                  className="
                    bg-red-50
                    text-red-600
                    p-3
                    rounded-lg
                    text-sm
                    mb-5
                    text-center
                    font-medium
                    border
                    border-red-100
                  "
                >
                  {error}
                </div>

              )}

              {/* ==================================================
                  FORM
              ================================================== */}
              <form
                onSubmit={handleSubmit}
                className="space-y-5"
              >

                {/* NAME - REGISTER ONLY */}
                {!isLogin && (

                  <div>

                    <label
                      className="
                        block
                        text-sm
                        font-semibold
                        text-gray-700
                        mb-1
                      "
                    >
                      Full Name
                    </label>

                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      autoComplete="name"
                      className="
                        w-full
                        px-4
                        py-3
                        bg-gray-50
                        border
                        border-gray-200
                        rounded-xl
                        focus:bg-white
                        focus:ring-2
                        focus:ring-amber-500
                        focus:border-amber-500
                        transition-all
                        outline-none
                      "
                      placeholder="Aarav Sharma"
                    />

                  </div>

                )}

                {/* EMAIL */}
                <div>

                  <label
                    className="
                      block
                      text-sm
                      font-semibold
                      text-gray-700
                      mb-1
                    "
                  >
                    Email Address
                  </label>

                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    autoComplete="email"
                    className="
                      w-full
                      px-4
                      py-3
                      bg-gray-50
                      border
                      border-gray-200
                      rounded-xl
                      focus:bg-white
                      focus:ring-2
                      focus:ring-amber-500
                      focus:border-amber-500
                      transition-all
                      outline-none
                    "
                    placeholder="you@example.com"
                  />

                </div>

                {/* PASSWORD */}
                <div>

                  <label
                    className="
                      block
                      text-sm
                      font-semibold
                      text-gray-700
                      mb-1
                    "
                  >
                    Password
                  </label>

                  <input
                    type="password"
                    name="password"
                    required
                    minLength={6}
                    value={formData.password}
                    onChange={handleChange}
                    autoComplete={
                      isLogin
                        ? 'current-password'
                        : 'new-password'
                    }
                    className="
                      w-full
                      px-4
                      py-3
                      bg-gray-50
                      border
                      border-gray-200
                      rounded-xl
                      focus:bg-white
                      focus:ring-2
                      focus:ring-amber-500
                      focus:border-amber-500
                      transition-all
                      outline-none
                    "
                    placeholder="••••••••"
                  />

                </div>

                {/* SUBMIT */}
                <button
                  type="submit"
                  disabled={loading}
                  className="
                    w-full
                    bg-amber-600
                    hover:bg-amber-700
                    text-white
                    font-bold
                    py-3.5
                    px-4
                    rounded-xl
                    transition-all
                    shadow-lg
                    hover:shadow-xl
                    hover:-translate-y-0.5
                    flex
                    justify-center
                    items-center
                    mt-2
                    disabled:opacity-60
                    disabled:cursor-not-allowed
                    disabled:hover:translate-y-0
                  "
                >

                  {loading ? (
                    <>
                      <span className="mr-2">
                        ⏳
                      </span>
                      Processing...
                    </>
                  ) : (
                    isLogin
                      ? 'Sign In'
                      : 'Create Account'
                  )}

                </button>

              </form>

              {/* ==================================================
                  SWITCH LOGIN / REGISTER
              ================================================== */}
              <div
                className="
                  mt-8
                  text-center
                  pt-6
                  border-t
                  border-gray-100
                "
              >

                <p className="text-gray-600 text-sm">

                  {isLogin
                    ? "Don't have an account?"
                    : 'Already have an account?'}

                  {' '}

                  <button
                    type="button"
                    onClick={switchAuthMode}
                    disabled={loading}
                    className="
                      text-amber-600
                      hover:text-amber-700
                      font-bold
                      ml-1
                      transition-colors
                      disabled:opacity-50
                    "
                  >
                    {isLogin
                      ? 'Sign up here'
                      : 'Sign in here'}
                  </button>

                </p>

              </div>

            </div>

          </div>

        </div>

      )}

    </div>
  );
}