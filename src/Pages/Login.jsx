import React, { useContext, useState } from "react";
import { FaEye, FaEyeSlash, FaGoogle } from "react-icons/fa";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import { AuthContext } from "../Provider/AuthProvider";

const Login = () => {
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);

  const { GoogleLogin, createLogin } = useContext(AuthContext);

  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || "/";

  // Email & Password Login
  const handleLogin = async (event) => {
    event.preventDefault();

    const form = event.target;
    const email = form.email.value;
    const pass = form.password.value;

    try {
      setLoading(true);

      await createLogin(email, pass);

      await Swal.fire({
        title: "Login Successful!",
        text: "Welcome back to your account.",
        icon: "success",
        confirmButtonText: "Continue",
        confirmButtonColor: "#2563eb",
      });

      form.reset();
      navigate(from, { replace: true });
    } catch (error) {
      Swal.fire({
        title: "Login Unsuccessful!",
        text: error.message,
        icon: "error",
        confirmButtonText: "Try Again",
        confirmButtonColor: "#dc2626",
      });
    } finally {
      setLoading(false);
    }
  };

  // Google Login
  const loginGoogle = async () => {
    try {
      setGoogleLoading(true);

      await GoogleLogin();

      await Swal.fire({
        title: "Login Successful!",
        text: "Welcome back to your account.",
        icon: "success",
        confirmButtonText: "Continue",
        confirmButtonColor: "#2563eb",
      });

      navigate(from, { replace: true });
    } catch (error) {
      Swal.fire({
        title: "Google Login Failed!",
        text: error.message,
        icon: "error",
        confirmButtonText: "Try Again",
      });
    } finally {
      setGoogleLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center px-4 py-10 sm:px-6 pt-28 sm:pt-8">
      <div className="w-full max-w-md">
        {/* Login Card */}
        <div className="bg-white rounded-2xl shadow-lg border border-slate-200 overflow-hidden">
          {/* Header */}
          <div className="bg-slate-800 px-6 py-8 text-center">
            <div className="bg-blue-500/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-3xl">✈️</span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              Welcome Back!
            </h2>

            <p className="text-slate-300 text-sm mt-2">
              Login to continue your flight journey.
            </p>
          </div>

          {/* Form */}
          <div className="p-6 sm:p-8">
            <form onSubmit={handleLogin} className="space-y-5">
              {/* Email */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Email Address
                </label>

                <input
                  type="email"
                  placeholder="Enter your email"
                  name="email"
                  className="w-full p-3 border border-slate-300 rounded-lg bg-white text-slate-800 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition"
                  required
                />
              </div>

              {/* Password */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Password
                </label>

                <div className="relative">
                  <input
                    type={show ? "text" : "password"}
                    placeholder="Enter your password"
                    name="password"
                    className="w-full p-3 pr-12 border border-slate-300 rounded-lg bg-white text-slate-800 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition"
                    required
                  />

                  <button
                    type="button"
                    onClick={() => setShow(!show)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-blue-700"
                    aria-label={show ? "Hide password" : "Show password"}
                  >
                    {show ? <FaEyeSlash /> : <FaEye />}
                  </button>
                </div>
              </div>

              {/* Login Button */}
              <button
                type="submit"
                disabled={loading || googleLoading}
                className="w-full bg-blue-700 hover:bg-blue-800 disabled:bg-blue-400 text-white font-bold py-3 rounded-lg transition duration-300"
              >
                {loading ? "Logging in..." : "Login"}
              </button>
            </form>

            {/* Divider */}
            <div className="flex items-center gap-4 my-6">
              <div className="flex-1 border-t border-slate-200"></div>

              <span className="text-sm text-slate-500 font-medium">OR</span>

              <div className="flex-1 border-t border-slate-200"></div>
            </div>

            {/* Google Login */}
            <button
              onClick={loginGoogle}
              type="button"
              disabled={loading || googleLoading}
              className="w-full flex items-center justify-center gap-3 border border-slate-300 hover:bg-slate-50 disabled:opacity-50 text-slate-700 font-semibold py-3 rounded-lg transition duration-300"
            >
              <FaGoogle className="text-red-500" />

              {googleLoading ? "Please wait..." : "Continue with Google"}
            </button>

            {/* Register Link */}
            <div className="text-center mt-7">
              <p className="text-sm text-slate-600">
                New Customer?
                <Link
                  to="/register"
                  className="text-blue-700 font-bold ml-1 hover:underline"
                >
                  Create Account
                </Link>
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <p className="text-center text-xs text-slate-500 mt-5">
          Your journey starts here. Book your flight with confidence.
        </p>
      </div>
    </div>
  );
};

export default Login;
