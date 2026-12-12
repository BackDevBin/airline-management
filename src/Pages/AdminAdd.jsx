import React, { useState } from "react";
import { Link } from "react-router-dom";
import Swal from "sweetalert2";

const AdminAdd = () => {
  const [loading, setLoading] = useState(false);

  const HandleAddFlight = (event) => {
    event.preventDefault();

    const form = event.target;

    const flightDetails = {
      from_location: form.from.value,
      to_location: form.to.value,
      departure_date: form.dep.value,
      arrival_date: form.arr.value,
      departure_time: form.depTime.value,
      arrival_time: form.arrTime.value,
      airport_name: form.airport.value,
      total_journey_time: form.jourTime.value,
      flight_class_type: form.category.value,
      ticket_price: form.price.value,
    };

    setLoading(true);

    fetch("https://airline-server-deployment.vercel.app/search", {
      method: "POST",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify(flightDetails),
    })
      .then((res) => {
        if (!res.ok) throw new Error("Failed to add flight");
        return res.json();
      })
      .then((data) => {
        if (data.insertedId) {
          form.reset();

          Swal.fire({
            title: "Flight Added Successfully!",
            text: "Your new flight has been added.",
            icon: "success",
            confirmButtonText: "Continue",
            confirmButtonColor: "#2563eb",
          });
        } else {
          throw new Error("Flight was not added");
        }
      })
      .catch((error) => {
        console.error(error);

        Swal.fire({
          title: "Something Went Wrong!",
          text: "Unable to add flight. Please try again.",
          icon: "error",
          confirmButtonColor: "#dc2626",
        });
      })
      .finally(() => setLoading(false));
  };

  const inputStyle =
    "input input-bordered w-full bg-slate-50 border-slate-200 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-200 rounded-xl";

  const labelStyle = "block text-sm font-semibold text-slate-700 mb-2";

  return (
    <div className="min-h-screen bg-slate-100">
      <div className="max-w-7xl mx-auto bg-gradient-to-r from-blue-50 via-white to-indigo-50 border border-blue-100 pb-20">
        {/* Header */}

        <div className=" p-5 md:p-7 shadow-sm ">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-5">
            {/* Left Side */}
            <div className="text-center sm:text-left">
              <div className="flex justify-center sm:justify-start mb-2">
                <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                  ✈ Management System
                </span>
              </div>

              <h1 className="text-2xl md:text-3xl font-extrabold text-slate-800">
                Admin Dashboard
              </h1>

              <p className="text-slate-500 mt-2 text-sm md:text-base">
                Manage your flights and bookings easily.
              </p>
            </div>

            {/* Right Side */}
            <div className="flex flex-col items-center gap-2 bg-white border border-blue-100 rounded-xl">
              <Link
                to="/"
                className="flex-1 sm:flex-none w-full text-center bg-blue-600 hover:bg-blue-700 text-white px-4 sm:px-5 py-3 rounded-xl font-semibold text-xs sm:text-sm shadow-md shadow-blue-200 transition duration-300"
              >
                🏠 Back to Home
              </Link>

              <div className="flex-1 sm:flex-none text-center  px-4 sm:px-5 py-2 shadow-sm">
                <p className="text-xs text-slate-500 font-medium">
                  Admin Panel
                </p>

                <h2 className="font-bold text-blue-600 mt-1">Add New Flight</h2>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div className="bg-gradient-to-r from-blue-50 via-white to-indigo-50 border-b-2 border-blue-200 shadow-sm mb-8">
          <div className="grid grid-cols-2 sm:grid-cols-4">
            <Link
              to="/admin"
              className="bg-blue-100 text-slate-700 py-3 px-2 text-center font-semibold text-sm hover:bg-blue-200 hover:text-blue-700 transition"
            >
              ✈ SHOW FLIGHT
            </Link>

            <Link
              to="/add"
              className="bg-blue-600 text-white  py-3 px-2 text-center font-semibold text-sm hover:bg-blue-700 transition"
            >
              + ADD FLIGHT
            </Link>

            <Link
              to="/ticket"
              className="bg-blue-100 text-slate-700 py-3 px-2 text-center font-semibold text-sm hover:bg-blue-200 hover:text-blue-700 transition"
            >
              🎫 SHOW TICKET
            </Link>

            <Link
              to="/customer"
              className="bg-blue-100 text-slate-700 py-3 px-2 text-center font-semibold text-sm hover:bg-blue-200 hover:text-blue-700 transition"
            >
              👥 CUSTOMER
            </Link>
          </div>
        </div>

        {/* Form Container */}
        <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
          {/* Form Header */}
          <div className="bg-gradient-to-r from-blue-700 to-blue-500 px-6 py-7 md:px-8">
            <div className="flex items-center gap-3">
              <div className="bg-white/20 rounded-xl p-3 text-2xl">✈️</div>

              <div>
                <h2 className="text-xl md:text-2xl font-bold text-white">
                  Flight Information
                </h2>

                <p className="text-blue-100 text-sm mt-1">
                  Fill in the details to add a new flight.
                </p>
              </div>
            </div>
          </div>

          {/* Form Body */}
          <form onSubmit={HandleAddFlight} className="p-5 md:p-8 space-y-7">
            {/* Route Information */}
            <div>
              <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
                <span className="text-blue-600">01.</span>
                Route Information
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className={labelStyle}>From Location</label>

                  <input
                    type="text"
                    placeholder="e.g. Dhaka"
                    name="from"
                    className={inputStyle}
                    required
                  />
                </div>

                <div>
                  <label className={labelStyle}>To Location</label>

                  <input
                    type="text"
                    placeholder="e.g. London"
                    name="to"
                    className={inputStyle}
                    required
                  />
                </div>
              </div>
            </div>

            <div className="border-t border-slate-100"></div>

            {/* Flight Details */}
            <div>
              <h3 className="text-lg font-bold text-slate-800 mb-4">
                <span className="text-blue-600">02.</span> Flight Details
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className={labelStyle}>Ticket Price</label>

                  <input
                    type="number"
                    placeholder="Enter ticket price"
                    name="price"
                    min="1"
                    className={inputStyle}
                    required
                  />
                </div>

                <div>
                  <label className={labelStyle}>Journey Duration</label>

                  <input
                    type="text"
                    placeholder="e.g. 5 Hours 30 Minutes"
                    name="jourTime"
                    className={inputStyle}
                    required
                  />
                </div>

                <div className="md:col-span-2">
                  <label className={labelStyle}>Flight Class</label>

                  <select
                    className="select select-bordered w-full bg-slate-50 border-slate-200 rounded-xl focus:outline-none focus:border-blue-500"
                    name="category"
                    required
                  >
                    <option value="Economy">Economy</option>
                    <option value="First Class">First Class</option>
                    <option value="Premium">Premium</option>
                    <option value="Business">Business</option>
                  </select>
                </div>

                <div className="md:col-span-2">
                  <label className={labelStyle}>Airport Name</label>

                  <input
                    type="text"
                    placeholder="Enter airport name"
                    name="airport"
                    className={inputStyle}
                    required
                  />
                </div>
              </div>
            </div>

            <div className="border-t border-slate-100"></div>

            {/* Date & Time */}
            <div>
              <h3 className="text-lg font-bold text-slate-800 mb-4">
                <span className="text-blue-600">03.</span> Departure & Arrival
                Schedule
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className={labelStyle}>Departure Date</label>

                  <input
                    type="date"
                    name="dep"
                    className={inputStyle}
                    required
                  />
                </div>

                <div>
                  <label className={labelStyle}>Arrival Date</label>

                  <input
                    type="date"
                    name="arr"
                    className={inputStyle}
                    required
                  />
                </div>

                <div>
                  <label className={labelStyle}>Departure Time</label>

                  <input
                    type="time"
                    name="depTime"
                    className={inputStyle}
                    required
                  />
                </div>

                <div>
                  <label className={labelStyle}>Arrival Time</label>

                  <input
                    type="time"
                    name="arrTime"
                    className={inputStyle}
                    required
                  />
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <div className="pt-3">
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-bold py-3.5 rounded-xl shadow-md shadow-blue-200 transition duration-300"
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <span className="loading loading-spinner loading-sm"></span>
                    Adding Flight...
                  </span>
                ) : (
                  "+ ADD NEW FLIGHT"
                )}
              </button>

              <p className="text-center text-sm text-slate-500 mt-5">
                Want to check your flight list?{" "}
                <Link
                  to="/admin"
                  className="text-blue-600 font-semibold hover:underline"
                >
                  View All Flights
                </Link>
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AdminAdd;
