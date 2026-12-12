import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Swal from "sweetalert2";

const FightUpdate = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [flight, setFlight] = useState({});
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);

  // Fetch old flight data
  useEffect(() => {
    fetch(`https://airline-server-deployment.vercel.app/search/${id}`)
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to fetch flight data");
        }
        return res.json();
      })
      .then((data) => {
        setFlight(data);
      })
      .catch((error) => {
        console.error(error);
        Swal.fire("Error!", "Could not load flight data.", "error");
      })
      .finally(() => setLoading(false));
  }, [id]);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFlight((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Update flight

  const handleUpdate = async (e) => {
    e.preventDefault();

    setUpdating(true);

    try {
      const response = await fetch(
        `https://airline-server-deployment.vercel.app/search/${id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(flight),
        },
      );

      if (!response.ok) {
        throw new Error("Flight update failed");
      }

      const data = await response.json();

      if (data.matchedCount > 0) {
        Swal.fire({
          title: "Updated!",
          text: "Flight information updated successfully.",
          icon: "success",
          confirmButtonColor: "#2563eb",
        }).then(() => {
          navigate("/admin");
        });
      } else {
        Swal.fire("Not Found!", "Flight not found in database.", "error");
      }
    } catch (error) {
      console.error(error);

      Swal.fire("Error!", "Failed to update flight.", "error");
    } finally {
      setUpdating(false);
    }
  };

  // Loading screen
  if (loading) {
    return (
      <div className="min-h-screen flex justify-center items-center">
        <span className="loading loading-spinner loading-lg text-blue-600"></span>
      </div>
    );
  }

  // Reusable input component
  const inputClass =
    "w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition";

  const fields = [
    {
      name: "from_location",
      label: "From Location",
      type: "text",
    },
    {
      name: "to_location",
      label: "To Location",
      type: "text",
    },
    {
      name: "departure_time",
      label: "Departure Time",
      type: "time",
    },
    {
      name: "arrival_time",
      label: "Arrival Time",
      type: "time",
    },
    {
      name: "departure_date",
      label: "Departure Date",
      type: "date",
    },
    {
      name: "arrival_date",
      label: "Arrival Date",
      type: "date",
    },
    {
      name: "total_journey_time",
      label: "Total Journey Time",
      type: "text",
    },
    {
      name: "airport_name",
      label: "Airport Name",
      type: "text",
    },
    {
      name: "ticket_price",
      label: "Ticket Price",
      type: "number",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-100 px-4 py-10 pt-28 sm:pt-10">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <p className="text-blue-600 font-semibold text-sm uppercase tracking-wider">
            Management System
          </p>

          <h1 className="text-3xl font-bold text-slate-800 mt-2">
            Update Flight
          </h1>

          <p className="text-slate-500 mt-2">
            Edit your existing flight information below.
          </p>
        </div>

        {/* Update Form */}
        <form
          onSubmit={handleUpdate}
          className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-slate-200"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Dynamic Inputs */}
            {fields.map((field) => (
              <div key={field.name}>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  {field.label}
                </label>

                <input
                  type={field.type}
                  name={field.name}
                  value={flight[field.name] ?? ""}
                  onChange={handleChange}
                  required
                  className={inputClass}
                  placeholder={`Enter ${field.label}`}
                />
              </div>
            ))}

            {/* Flight Class */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Flight Class
              </label>

              <select
                name="flight_class_type"
                value={flight.flight_class_type ?? ""}
                onChange={handleChange}
                required
                className={inputClass}
              >
                <option value="">Select Flight Class</option>
                <option value="Economy">Economy</option>
                <option value="Business">Business</option>
                <option value="First Class">First Class</option>
              </select>
            </div>
          </div>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 mt-8">
            <button
              type="submit"
              disabled={updating}
              className="flex-1 bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition disabled:opacity-50"
            >
              {updating ? "Updating..." : "Update Flight"}
            </button>

            <button
              type="button"
              onClick={() => navigate("/admin")}
              className="flex-1 bg-slate-200 text-slate-700 py-3 rounded-lg font-semibold hover:bg-slate-300 transition"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default FightUpdate;
