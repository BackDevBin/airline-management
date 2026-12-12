import React, { useState } from "react";
import { Link, useLoaderData, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

const UpdateTicket = () => {
  const toy = useLoaderData();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);

  const handleUpdateBtn = async (event) => {
    event.preventDefault();

    const form = event.target;

    const phn = form.phone.value;
    const flight_class_type = form.flightClass.value;
    const airport_name = form.airport.value;
    const departure_date = form.dat.value;

    const toyDetails = {
      phn,
      flight_class_type,
      airport_name,
      departure_date,
    };

    try {
      setLoading(true);

      const res = await fetch(
        `https://airline-server-deployment.vercel.app/ticket/${toy._id}`,
        {
          method: "PUT",
          headers: {
            "content-type": "application/json",
          },
          body: JSON.stringify(toyDetails),
        },
      );

      if (!res.ok) {
        throw new Error("Update failed");
      }

      const data = await res.json();

      if (data.modifiedCount > 0) {
        await Swal.fire({
          title: "Ticket Updated Successfully!",
          text: "Your ticket information has been updated.",
          icon: "success",
          confirmButtonText: "Continue",
          confirmButtonColor: "#2563eb",
        });

        navigate("/dash");
      } else {
        Swal.fire({
          title: "No Changes Found",
          text: "You haven't changed any information.",
          icon: "info",
          confirmButtonColor: "#2563eb",
        });
      }
    } catch (error) {
      Swal.fire({
        title: "Update Failed!",
        text: "Something went wrong. Please try again.",
        icon: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 py-10 px-4 pt-28 sm:px-6 sm:pt-8 lg:px-10">
      <div className="max-w-3xl mx-auto">
        {/* Page Header */}
        <div className="text-center mb-8">
          <p className="text-blue-700 font-semibold text-sm uppercase tracking-widest">
            Manage Your Booking
          </p>

          <h2 className="text-2xl sm:text-3xl font-bold text-slate-800 mt-2">
            Update Your Ticket
          </h2>

          <p className="text-slate-500 text-sm sm:text-base mt-2">
            Update your passenger and flight information below.
          </p>
        </div>

        {/* Update Card */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
          {/* Card Header */}
          <div className="bg-slate-800 px-5 sm:px-7 py-5">
            <div className="flex items-center gap-3">
              <div className="bg-blue-500/20 p-3 rounded-lg text-2xl">✈️</div>

              <div>
                <h3 className="text-white text-lg sm:text-xl font-bold">
                  Ticket Information
                </h3>

                <p className="text-slate-300 text-xs sm:text-sm mt-1">
                  Ticket ID: {toy._id}
                </p>
              </div>
            </div>
          </div>

          {/* Flight Summary */}
          <div className="p-5 sm:p-7">
            <div className="bg-blue-50 rounded-xl p-4 sm:p-5 mb-7">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-2xl sm:text-3xl font-bold text-blue-800">
                    {toy.from_location}
                  </p>

                  <p className="text-sm text-slate-600 mt-1">
                    {toy.departure_time}
                  </p>
                </div>

                <div className="flex-1 text-center px-2">
                  <div className="text-xl mb-2">✈️</div>

                  <div className="border-t-2 border-dashed border-blue-400"></div>

                  <p className="text-xs text-slate-500 mt-2">
                    {toy.total_journey_time}
                  </p>
                </div>

                <div className="text-right">
                  <p className="text-2xl sm:text-3xl font-bold text-blue-800">
                    {toy.to_location}
                  </p>

                  <p className="text-sm text-slate-600 mt-1">
                    {toy.arrival_time}
                  </p>
                </div>
              </div>
            </div>

            {/* Update Form */}
            <form onSubmit={handleUpdateBtn}>
              <h3 className="text-lg font-bold text-slate-800 mb-5">
                Edit Information
              </h3>

              <div className="space-y-5">
                {/* Phone and Flight Class */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                      Phone Number
                    </label>

                    <input
                      type="tel"
                      placeholder="Phone Number"
                      defaultValue={toy.phn}
                      name="phone"
                      className="w-full p-3 border border-slate-300 rounded-lg bg-white text-slate-800 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                      Flight Class
                    </label>

                    <select
                      name="flightClass"
                      defaultValue={toy.flight_class_type}
                      className="w-full p-3 border border-slate-300 rounded-lg bg-white text-slate-800 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition"
                      required
                    >
                      <option value="Economy">Economy</option>
                      <option value="Business">Business</option>
                      <option value="First Class">First Class</option>
                    </select>
                  </div>
                </div>

                {/* Airport */}
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Airport Location
                  </label>

                  <input
                    type="text"
                    placeholder="Airport Location"
                    defaultValue={toy.airport_name}
                    name="airport"
                    className="w-full p-3 border border-slate-300 rounded-lg bg-white text-slate-800 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition"
                    required
                  />
                </div>

                {/* Departure Date */}
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Departure Date
                  </label>

                  <input
                    type="date"
                    name="dat"
                    defaultValue={toy.departure_date}
                    className="w-full p-3 border border-slate-300 rounded-lg bg-white text-slate-800 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition"
                    required
                  />
                </div>
              </div>

              {/* Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 mt-8">
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 bg-blue-700 hover:bg-blue-800 disabled:bg-blue-400 text-white font-bold py-3 rounded-lg transition duration-300"
                >
                  {loading ? "Updating..." : "Update Ticket"}
                </button>

                <Link
                  to="/dash"
                  className="flex-1 text-center border border-slate-300 hover:bg-slate-100 text-slate-700 font-semibold py-3 rounded-lg transition"
                >
                  Back to Dashboard
                </Link>
              </div>
            </form>
          </div>
        </div>

        {/* Footer Note */}
        <p className="text-center text-xs text-slate-500 mt-5">
          Please review your information carefully before updating your ticket.
        </p>
      </div>
    </div>
  );
};

export default UpdateTicket;
