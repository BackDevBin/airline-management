import React, { useEffect, useState } from "react";
import { Link, useLoaderData } from "react-router-dom";
import Swal from "sweetalert2";

const AdminTicket = () => {
  const allTicket = useLoaderData();
  const [userOwnToys, setUserOwnToys] = useState([]);
  const [loadingId, setLoadingId] = useState(null);

  useEffect(() => {
    setUserOwnToys(Array.isArray(allTicket) ? allTicket : []);
  }, [allTicket]);

  // Delete Ticket
  const handleDeleteBtn = (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this ticket!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#dc2626",
      cancelButtonColor: "#64748b",
      confirmButtonText: "Yes, cancel it!",
    }).then((result) => {
      if (result.isConfirmed) {
        setLoadingId(id);

        fetch(`https://airline-server-deployment.vercel.app/ticket/${id}`, {
          method: "DELETE",
        })
          .then((res) => {
            if (!res.ok) throw new Error("Delete failed");
            return res.json();
          })
          .then((data) => {
            if (data.deletedCount > 0) {
              setUserOwnToys((prev) =>
                prev.filter((ticket) => ticket._id !== id),
              );

              Swal.fire({
                title: "Cancelled!",
                text: "Ticket has been cancelled successfully.",
                icon: "success",
                confirmButtonColor: "#2563eb",
              });
            }
          })
          .catch(() => {
            Swal.fire("Error!", "Unable to cancel ticket.", "error");
          })
          .finally(() => setLoadingId(null));
      }
    });
  };

  // Accept Ticket
  const handleAccept = (id) => {
    Swal.fire({
      title: "Accept Booking?",
      text: "Do you want to accept this ticket request?",
      icon: "question",
      showCancelButton: true,
      confirmButtonColor: "#16a34a",
      cancelButtonColor: "#64748b",
      confirmButtonText: "Yes, accept!",
    }).then((result) => {
      if (result.isConfirmed) {
        Swal.fire({
          title: "Request Accepted!",
          text: "The booking request has been accepted.",
          icon: "success",
          confirmButtonColor: "#2563eb",
        });
      }
    });
  };

  return (
    <div className="min-h-screen bg-slate-100 ">
      <div className="max-w-7xl mx-auto bg-gradient-to-r from-blue-50 via-white to-indigo-50 border border-blue-100 pb-16">
        {/* Dashboard Header */}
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

            <div className="flex flex-col items-center gap-2 bg-white border border-blue-100 rounded-xl ">
              <Link
                to="/"
                className="flex-1 sm:flex-none text-center w-full bg-blue-600 hover:bg-blue-700 text-white px-4 sm:px-5 py-3 rounded-xl font-semibold text-xs sm:text-sm shadow-md shadow-blue-200 transition duration-300"
              >
                🏠 Back to Home
              </Link>

              <div className="flex-1 sm:flex-none text-center  px-4 sm:px-5 py-2 shadow-sm">
                <p className="text-xs text-slate-500 font-medium">
                  Available tickets
                </p>

                <h2 className="text-2xl font-extrabold text-blue-600 mt-1">
                  {userOwnToys.length}
                </h2>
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
              className="bg-blue-100 text-slate-700  py-3 px-2 text-center font-semibold text-sm hover:bg-blue-200 hover:text-blue-700 transition"
            >
              + ADD FLIGHT
            </Link>

            <Link
              to="/ticket"
              className="bg-blue-600 text-white py-3 px-2 text-center font-semibold text-sm hover:bg-blue-700 transition"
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

        {/* Ticket Section */}
        <div className="mb-6 px-5">
          <h2 className="text-xl font-bold text-slate-800">Booking Requests</h2>

          <p className="text-sm text-slate-500 mt-1">
            Review and manage all customer ticket bookings.
          </p>
        </div>

        {/* Empty State */}
        {userOwnToys.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 text-center py-16 px-4">
            <div className="text-5xl mb-4">🎫</div>

            <h3 className="text-xl font-bold text-slate-700">
              No Tickets Found
            </h3>

            <p className="text-slate-500 mt-2">
              There are currently no booking requests.
            </p>

            <Link
              to="/admin"
              className="inline-block mt-5 bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
            >
              View Flights
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 p-5">
            {userOwnToys.map((toy) => (
              <div
                key={toy._id}
                className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-lg transition duration-300"
              >
                {/* Ticket Header */}
                <div className="bg-slate-800 px-5 py-4 text-white">
                  <div className="flex justify-between items-center gap-3">
                    <div>
                      <p className="text-xs text-blue-100 uppercase tracking-wider">
                        Booking Ticket
                      </p>

                      <h3 className="font-bold text-lg mt-1">
                        Flight Reservation
                      </h3>
                    </div>

                    <div className="bg-orange-500/20 text-orange-300 rounded-lg px-3 py-2 text-xs font-semibold">
                      #{toy._id.slice(-6).toUpperCase()}
                    </div>
                  </div>
                </div>

                {/* Ticket Body */}
                <div className="p-5">
                  {/* Ticket ID */}
                  <div className="mb-5">
                    <p className="text-xs font-semibold text-slate-500 uppercase mb-1">
                      Ticket Number
                    </p>

                    <p className="text-sm font-semibold text-slate-700 break-all bg-slate-50 border border-slate-200 p-2 rounded-lg">
                      {toy._id}
                    </p>
                  </div>

                  {/* Destination */}
                  <div className="flex justify-between items-center gap-3 mb-6">
                    <div>
                      <p className="text-xs text-slate-500 mb-1">Destination</p>

                      <h3 className="text-xl font-bold text-blue-700">
                        {toy.to_location}
                      </h3>

                      <p className="text-xs text-slate-500 mt-1">
                        {toy.airport_name}
                      </p>
                    </div>

                    <div className="text-2xl text-blue-500">✈️</div>
                  </div>

                  {/* Details */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="bg-slate-50 rounded-xl p-3">
                      <p className="text-xs text-slate-500 mb-1">
                        Departure Date
                      </p>

                      <p className="font-semibold text-slate-700 text-sm">
                        {toy.departure_date}
                      </p>
                    </div>

                    <div className="bg-slate-50 rounded-xl p-3">
                      <p className="text-xs text-slate-500 mb-1">
                        Departure Time
                      </p>

                      <p className="font-semibold text-slate-700 text-sm">
                        {toy.departure_time}
                      </p>
                    </div>

                    <div className="bg-slate-50 rounded-xl p-3">
                      <p className="text-xs text-slate-500 mb-1">
                        Payment Method
                      </p>

                      <p className="font-semibold text-slate-700 text-sm">
                        MasterCard
                      </p>
                    </div>

                    <div className="bg-slate-50 rounded-xl p-3">
                      <p className="text-xs text-slate-500 mb-1">
                        Payment Status
                      </p>

                      <span className="inline-flex items-center gap-1 text-green-700 bg-green-100 px-2 py-1 rounded-full text-xs font-bold">
                        <span className="w-2 h-2 rounded-full bg-green-500"></span>
                        Completed
                      </span>
                    </div>
                  </div>

                  {/* Divider */}
                  <div className="border-t border-dashed border-slate-300 my-5"></div>

                  {/* Actions */}
                  <div className="flex flex-col sm:flex-row gap-3">
                    <button
                      onClick={() => handleAccept(toy._id)}
                      className="flex-1 bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-xl transition"
                    >
                      ✓ Accept Request
                    </button>

                    <button
                      onClick={() => handleDeleteBtn(toy._id)}
                      disabled={loadingId === toy._id}
                      className="flex-1 bg-red-50 border border-red-200 hover:bg-red-600 hover:text-white text-red-600 font-semibold py-3 rounded-xl transition disabled:opacity-50"
                    >
                      {loadingId === toy._id
                        ? "Cancelling..."
                        : "✕ Cancel Ticket"}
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

export default AdminTicket;
