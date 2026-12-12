import React, { useContext, useEffect, useState } from "react";
import { AuthContext } from "../Provider/AuthProvider";
import { Link, useLoaderData } from "react-router-dom";
import Swal from "sweetalert2";
import { IoChevronBackOutline } from "react-icons/io5";

const Dashboard = () => {
  const toys = useLoaderData() || [];
  const { user } = useContext(AuthContext);

  const [userOwnToys, setUserOwnToys] = useState([]);
  const [deletingId, setDeletingId] = useState(null);

  // Filter logged-in user's tickets
  useEffect(() => {
    if (user?.email) {
      const userToys = toys.filter((toy) => toy.email === user.email);

      setUserOwnToys(userToys);
    } else {
      setUserOwnToys([]);
    }
  }, [toys, user?.email]);

  // Delete Ticket
  const handleDeleteBtn = (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this ticket!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#dc2626",
      cancelButtonColor: "#64748b",
      confirmButtonText: "Yes, Cancel Ticket",
      cancelButtonText: "Keep Ticket",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          setDeletingId(id);

          const res = await fetch(
            `https://airline-server-deployment.vercel.app/ticket/${id}`,
            {
              method: "DELETE",
            },
          );

          if (!res.ok) {
            throw new Error("Delete failed");
          }

          const data = await res.json();

          if (data.deletedCount > 0) {
            setUserOwnToys((previous) =>
              previous.filter((toy) => toy._id !== id),
            );

            Swal.fire({
              title: "Cancelled!",
              text: "Your ticket has been cancelled successfully.",
              icon: "success",
              confirmButtonColor: "#2563eb",
            });
          } else {
            throw new Error("Ticket not found");
          }
        } catch (error) {
          Swal.fire({
            title: "Error!",
            text: "Unable to cancel your ticket. Please try again.",
            icon: "error",
          });
        } finally {
          setDeletingId(null);
        }
      }
    });
  };

  return (
    <div className="min-h-screen bg-slate-100 py-8 sm:py-12 px-4 sm:px-6 lg:px-10">
      <div className="max-w-6xl mx-auto">
        {/* Dashboard Header */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5 sm:p-7 mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
            <div>
              <Link
                to="/"
                className="inline-flex items-center text-blue-700 hover:text-blue-900 font-semibold text-sm uppercase "
              >
                <span className="text-xl">
                  <IoChevronBackOutline />
                </span>
                Back To Home
              </Link>

              <h2 className="text-2xl sm:text-3xl font-bold text-slate-800">
                My Bookings
              </h2>

              <p className="text-slate-500 text-sm mt-2">
                Manage and track all your flight bookings.
              </p>
            </div>

            <div className="flex items-center gap-3 bg-blue-50 p-4 rounded-xl">
              <div className="bg-blue-100 rounded-full p-3 text-2xl">👤</div>

              <div>
                <p className="text-xs text-slate-500 font-medium">
                  Welcome Back
                </p>

                <h3 className="text-base sm:text-lg font-bold text-slate-800">
                  {user?.displayName || "User"}
                </h3>

                <p className="text-xs text-slate-500 break-all">
                  {user?.email}
                </p>
              </div>
            </div>
          </div>

          {/* Ticket Counter */}
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-blue-50 border border-blue-100 rounded-lg p-4">
              <p className="text-sm text-slate-600 font-medium">
                Total Bookings
              </p>

              <h3 className="text-3xl font-bold text-blue-700 mt-1">
                {userOwnToys.length}
              </h3>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-lg p-4">
              <p className="text-sm text-slate-600 font-medium">
                Booking Status
              </p>

              <h3 className="text-xl font-bold text-green-600 mt-2">
                {userOwnToys.length > 0 ? "Active Bookings" : "No Bookings"}
              </h3>
            </div>
          </div>
        </div>

        {/* Booking List Header */}
        <div className="flex items-center justify-between mb-5">
          <h3 className="text-xl font-bold text-slate-800">
            Your Flight Tickets
          </h3>

          <span className="text-sm text-slate-500">
            {userOwnToys.length} Tickets
          </span>
        </div>

        {/* Empty State */}
        {userOwnToys.length === 0 ? (
          <div className="bg-white rounded-xl border border-slate-200 p-8 sm:p-12 text-center shadow-sm">
            <div className="text-5xl mb-4">✈️</div>

            <h3 className="text-xl font-bold text-slate-800">
              No Tickets Found!
            </h3>

            <p className="text-slate-500 text-sm mt-2">
              You haven't booked any flights yet.
            </p>

            <Link
              to="/"
              className="inline-block mt-6 bg-blue-700 hover:bg-blue-800 text-white font-semibold px-6 py-3 rounded-lg transition"
            >
              Explore Flights
            </Link>
          </div>
        ) : (
          <div className="space-y-5">
            {userOwnToys.map((toy) => (
              <div
                key={toy._id}
                className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden"
              >
                {/* Ticket Header */}
                <div className="bg-slate-800 text-white px-4 sm:px-6 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                  <div>
                    <p className="text-xs text-slate-300 uppercase tracking-wider">
                      Flight Booking
                    </p>

                    <p className="font-semibold text-sm mt-1 break-all">
                      Ticket ID: {toy._id}
                    </p>
                  </div>

                  <span className="bg-green-500/20 text-green-300 px-3 py-1 rounded-full text-xs font-semibold w-fit">
                    Confirmed
                  </span>
                </div>

                {/* Flight Route */}
                <div className="p-4 sm:p-6">
                  <div className="grid grid-cols-3 gap-2 items-center mb-6">
                    <div>
                      <p className="text-2xl sm:text-3xl font-bold text-blue-800 break-words">
                        {toy.from_location}
                      </p>

                      <p className="text-sm font-semibold text-slate-700 mt-1">
                        {toy.departure_time}
                      </p>

                      <p className="text-xs text-slate-500 mt-1">
                        {toy.departure_date}
                      </p>
                    </div>

                    <div className="text-center px-1">
                      <p className="text-xs text-slate-500 font-semibold mb-2">
                        {toy.total_journey_time}
                      </p>

                      <div className="relative flex items-center">
                        <div className="w-full border-t-2 border-dashed border-blue-400"></div>

                        <span className="absolute left-1/2 -translate-x-1/2 bg-white px-1 text-xl">
                          ✈️
                        </span>
                      </div>

                      <p className="text-xs text-slate-500 mt-2">
                        Flight Route
                      </p>
                    </div>

                    <div className="text-right">
                      <p className="text-2xl sm:text-3xl font-bold text-blue-800 break-words">
                        {toy.to_location}
                      </p>

                      <p className="text-sm font-semibold text-slate-700 mt-1">
                        {toy.arrival_time}
                      </p>

                      <p className="text-xs text-slate-500 mt-1">
                        {toy.arrival_date}
                      </p>
                    </div>
                  </div>

                  {/* Flight Information */}
                  <div className="border-t border-slate-200 pt-5">
                    <h4 className="text-sm font-bold text-slate-700 mb-4 uppercase tracking-wide">
                      Flight Details
                    </h4>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                      <div className="bg-slate-50 rounded-lg p-3">
                        <p className="text-xs text-slate-500">
                          Destination Airport
                        </p>

                        <p className="font-semibold text-slate-800 text-sm mt-1 break-words">
                          {toy.airport_name}
                        </p>
                      </div>

                      <div className="bg-slate-50 rounded-lg p-3">
                        <p className="text-xs text-slate-500">Departure Date</p>

                        <p className="font-semibold text-slate-800 text-sm mt-1">
                          {toy.departure_date}
                        </p>
                      </div>

                      <div className="bg-slate-50 rounded-lg p-3">
                        <p className="text-xs text-slate-500">Arrival Date</p>

                        <p className="font-semibold text-slate-800 text-sm mt-1">
                          {toy.arrival_date}
                        </p>
                      </div>

                      <div className="bg-slate-50 rounded-lg p-3">
                        <p className="text-xs text-slate-500">Flight Class</p>

                        <p className="font-semibold text-slate-800 text-sm mt-1">
                          {toy.flight_class_type}
                        </p>
                      </div>

                      <div className="bg-blue-50 rounded-lg p-3">
                        <p className="text-xs text-slate-500">Ticket Price</p>

                        <p className="font-bold text-blue-700 text-lg mt-1">
                          $ {toy.ticket_price}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-col sm:flex-row justify-end gap-3 mt-6 pt-5 border-t border-slate-200">
                    <Link
                      to={`/update/${toy._id}`}
                      className="text-center bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-lg font-semibold transition"
                    >
                      Update Ticket
                    </Link>

                    <button
                      onClick={() => handleDeleteBtn(toy._id)}
                      disabled={deletingId === toy._id}
                      className="bg-red-600 hover:bg-red-700 disabled:bg-red-400 text-white px-6 py-2.5 rounded-lg font-semibold transition"
                    >
                      {deletingId === toy._id
                        ? "Cancelling..."
                        : "Cancel Ticket"}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
