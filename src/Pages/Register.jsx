import React, { useContext, useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import { AuthContext } from "../Provider/AuthProvider";

const Register = () => {
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);

  const { createUser, logOut, userUpdateData } = useContext(AuthContext);

  const navigate = useNavigate();

  const handleSignUpForm = async (event) => {
    event.preventDefault();

    const form = event.target;

    const name = form.name.value;
    const email = form.email.value;
    const pass = form.password.value;
    const photo = form.image.value;

    if (pass.length < 6) {
      Swal.fire({
        title: "Weak Password!",
        text: "Password must be at least 6 characters long.",
        icon: "warning",
      });
      return;
    }

    try {
      setLoading(true);

      // Create Firebase User
      const result = await createUser(email, pass);
      const logUser = result.user;

      // Update User Profile
      await userUpdateData(logUser, name, photo);

      // Logout after registration
      await logOut();

      form.reset();

      await Swal.fire({
        title: "Congratulations!",
        text: "Your account has been successfully created.",
        icon: "success",
        confirmButtonText: "Continue",
        confirmButtonColor: "#2563eb",
      });

      navigate("/login", { replace: true });
    } catch (error) {
      Swal.fire({
        title: "Registration Unsuccessful!",
        text: error.message,
        icon: "error",
        confirmButtonText: "Try Again",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center px-4 py-10 sm:px-6 pt-28 sm:pt-8">
      <div className="w-full max-w-md">
        {/* Register Card */}
        <div className="bg-white rounded-2xl shadow-lg border border-slate-200 overflow-hidden">
          {/* Header */}
          <div className="bg-slate-800 px-6 py-8 text-center">
            <div className="bg-blue-500/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-3xl">✈️</span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              Create Account
            </h2>

            <p className="text-slate-300 text-sm mt-2">
              Join us and start your flight journey.
            </p>
          </div>

          {/* Form */}
          <div className="p-6 sm:p-8">
            <form onSubmit={handleSignUpForm} className="space-y-5">
              {/* Full Name */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Full Name
                </label>

                <input
                  type="text"
                  placeholder="Enter your full name"
                  name="name"
                  className="w-full p-3 border border-slate-300 rounded-lg bg-white text-slate-800 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition"
                  required
                />
              </div>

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

              {/* Photo URL */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Profile Photo URL
                </label>

                <input
                  type="url"
                  placeholder="Enter your photo URL"
                  name="image"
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
                    placeholder="Create a password"
                    name="password"
                    minLength={6}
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

                <p className="text-xs text-slate-500 mt-2">
                  Password must contain at least 6 characters.
                </p>
              </div>

              {/* Create Account Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-blue-700 hover:bg-blue-800 disabled:bg-blue-400 text-white font-bold py-3 rounded-lg transition duration-300"
              >
                {loading ? "Creating Account..." : "Create Account"}
              </button>
            </form>

            {/* Login Link */}
            <div className="text-center mt-7">
              <p className="text-sm text-slate-600">
                Already have an account?
                <Link
                  to="/login"
                  className="text-blue-700 font-bold ml-1 hover:underline"
                >
                  Login
                </Link>
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <p className="text-center text-xs text-slate-500 mt-5">
          Create your account and explore your next destination.
        </p>
      </div>
    </div>
  );
};

export default Register;
