import React, { useContext, useState } from "react";
import { AuthContext } from "../Provider/AuthProvider";
import { useLoaderData } from "react-router-dom";
import Swal from "sweetalert2";

const UserInterface = () => {
  const { user } = useContext(AuthContext);
  const ticket = useLoaderData();
  const [loading, setLoading] = useState(false);

  const {
    from_location,
    to_location,
    departure_date,
    arrival_date,
    departure_time,
    arrival_time,
    airport_name,
    total_journey_time,
    flight_class_type,
    ticket_price,
    _id,
  } = ticket;

  const HandleBooked = async (event) => {
    event.preventDefault();

    if (!user) {
      Swal.fire("Please login first!", "", "warning");
      return;
    }

    const form = event.target;

    const ticketDetails = {
      flight_id: _id,
      name: user.displayName,
      email: user.email,
      passPort: form.passport.value,
      phn: form.phone.value,
      from_location,
      to_location,
      departure_date,
      arrival_date,
      departure_time,
      arrival_time,
      airport_name,
      total_journey_time,
      flight_class_type,
      ticket_price,
    };

    try {
      setLoading(true);

      const res = await fetch(
        "https://airline-server-deployment.vercel.app/ticket",
        {
          method: "POST",
          headers: {
            "content-type": "application/json",
          },
          body: JSON.stringify(ticketDetails),
        },
      );

      if (!res.ok) {
        throw new Error("Booking failed");
      }

      const data = await res.json();

      if (data.insertedId) {
        Swal.fire({
          title: "Ticket Confirmed!",
          text: "Your flight ticket has been booked successfully.",
          icon: "success",
          confirmButtonText: "Continue",
          confirmButtonColor: "#1d4ed8",
        });

        form.reset();
      } else {
        throw new Error("Ticket was not confirmed");
      }
    } catch (error) {
      Swal.fire({
        title: "Booking Failed!",
        text: "Something went wrong. Please try again.",
        icon: "error",
        confirmButtonText: "OK",
      });
    } finally {
      setLoading(false);
    }
  };

  const Detail = ({ label, value }) => (
    <div className="bg-slate-50 border border-slate-100 rounded-lg p-3 min-w-0">
      <p className="text-xs text-slate-500 font-medium mb-1">{label}</p>
      <p className="text-sm sm:text-base font-semibold text-slate-800 break-words">
        {value}
      </p>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-100 pt-28 sm:pt-8 pb-8 sm:pb-12 px-4 sm:px-6 lg:px-10">
      <div className="max-w-6xl mx-auto">
        {/* Page Header */}
        <div className="text-center mb-8">
          <p className="text-blue-700 font-semibold text-sm uppercase tracking-widest">
            Flight Booking
          </p>

          <h2 className="text-2xl sm:text-3xl font-bold text-slate-800 mt-2">
            Complete Your Booking
          </h2>

          <p className="text-slate-500 mt-2 text-sm sm:text-base">
            Please review your flight details and enter your personal
            information.
          </p>
        </div>

        <form
          onSubmit={HandleBooked}
          className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8"
        >
          {/* Personal Information */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5 sm:p-7">
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-blue-100 text-blue-700 rounded-lg p-3">
                <span className="text-xl">👤</span>
              </div>

              <div>
                <h3 className="text-lg sm:text-xl font-bold text-slate-800">
                  Personal Information
                </h3>
                <p className="text-sm text-slate-500">Passenger details</p>
              </div>
            </div>

            <div className="space-y-5">
              {/* Name */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Full Name
                </label>

                <input
                  type="text"
                  value={user?.displayName || ""}
                  readOnly
                  className="w-full p-3 rounded-lg border border-slate-200 bg-slate-100 text-slate-700 outline-none"
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Email Address
                </label>

                <input
                  type="email"
                  value={user?.email || ""}
                  readOnly
                  className="w-full p-3 rounded-lg border border-slate-200 bg-slate-100 text-slate-700 outline-none"
                />
              </div>

              {/* Passport */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Passport Number
                </label>

                <input
                  type="text"
                  name="passport"
                  placeholder="Enter passport number"
                  required
                  className="w-full p-3 rounded-lg border border-slate-300 bg-white text-slate-800 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition"
                />
              </div>

              {/* Phone */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Phone Number
                </label>

                <input
                  type="tel"
                  name="phone"
                  placeholder="Enter phone number"
                  required
                  className="w-full p-3 rounded-lg border border-slate-300 bg-white text-slate-800 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition"
                />
              </div>
            </div>
          </div>

          {/* Flight Information */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5 sm:p-7">
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-blue-100 text-blue-700 rounded-lg p-3">
                <span className="text-xl">✈️</span>
              </div>

              <div>
                <h3 className="text-lg sm:text-xl font-bold text-slate-800">
                  Flight Information
                </h3>
                <p className="text-sm text-slate-500">
                  Your selected flight details
                </p>
              </div>
            </div>

            {/* Route */}
            <div className="bg-blue-50 rounded-xl p-4 sm:p-5 mb-5">
              <div className="flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-2xl sm:text-3xl font-bold text-blue-900 break-words">
                    {from_location}
                  </p>
                  <p className="text-sm text-slate-600 mt-1">
                    {departure_time}
                  </p>
                  <p className="text-xs text-slate-500 mt-1">
                    {departure_date}
                  </p>
                </div>

                <div className="flex-1 min-w-10 text-center">
                  <span className="text-xl">✈️</span>
                  <div className="border-t-2 border-dashed border-blue-400 my-2"></div>
                  <p className="text-xs text-slate-600">{total_journey_time}</p>
                </div>

                <div className="min-w-0 text-right">
                  <p className="text-2xl sm:text-3xl font-bold text-blue-900 break-words">
                    {to_location}
                  </p>
                  <p className="text-sm text-slate-600 mt-1">{arrival_time}</p>
                  <p className="text-xs text-slate-500 mt-1">{arrival_date}</p>
                </div>
              </div>
            </div>

            {/* Flight Details */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <Detail label="Airport" value={airport_name} />

              <Detail label="Flight Class" value={flight_class_type} />

              <Detail label="Departure Date" value={departure_date} />

              <Detail label="Arrival Date" value={arrival_date} />

              <Detail label="Departure Time" value={departure_time} />

              <Detail label="Arrival Time" value={arrival_time} />
            </div>

            {/* Price */}
            <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 mt-5 flex justify-between items-center gap-3">
              <div>
                <p className="text-sm text-slate-500 font-medium">
                  Total Ticket Price
                </p>

                <p className="text-xs text-slate-400 mt-1">Per Adult</p>
              </div>

              <p className="text-xl sm:text-2xl font-bold text-blue-700 break-all">
                {ticket_price}
              </p>
            </div>
          </div>

          {/* Confirm Button */}
          <div className="lg:col-span-2">
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-700 hover:bg-blue-800 disabled:bg-blue-400 text-white font-bold py-4 rounded-xl shadow-md transition duration-300 uppercase tracking-wide"
            >
              {loading ? "Processing Booking..." : "Confirm Booking"}
            </button>

            <p className="text-center text-xs text-slate-500 mt-3">
              Please check all information carefully before confirming your
              ticket.
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UserInterface;
