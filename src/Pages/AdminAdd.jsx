import React from "react";
import { Link } from "react-router-dom";
import Swal from "sweetalert2";

const AdminAdd = () => {
  const HandleAddFlight = (event) => {
    event.preventDefault();
    const form = event.target;
    const from_location = form.from.value;
    const to_location = form.to.value;
    const departure_date = form.dep.value;
    const arrival_date = form.arr.value;
    const departure_time = form.depTime.value;
    const arrival_time = form.arrTime.value;
    const airport_name = form.airport.value;
    const total_journey_time = form.jourTime.value;
    const flight_class_type = form.category.value;
    const ticket_price = form.price.value;
    const flightDetails = {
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

    console.log(flightDetails);
    fetch(`http://localhost:5000/search`, {
      method: "POST",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify(flightDetails),
    })
      .then((res) => res.json())
      .then((data) => {
        console.log(data);
        if (data.insertedId) {
          Swal.fire({
            title: "Flight Added Successfully !!!",
            text: "Do you want to continue",
            icon: "success",
            confirmButtonText: "Continue",
          });
        }
      });

    form.reset();
  };

  return (
    <div className="mx-14 my-10">
      <div className="w-full my-10">
        <div className="w-50 text-center">
          <h3 className="text-slate-700 text-xl font-semibold">Admin Panel</h3>
        </div>

        <div className="w-full my-10">
          <div className="w-50 text-center">
            <Link to="/admin">
              <button className="btn btn-primary normal-case  me-1">
                Show FLIGHT
              </button>
            </Link>
            <button className="btn btn-outline btn-primary normal-case  me-1">
              ADD FLIGHT
            </button>

            <Link to="/ticket">
              <button className="btn btn-primary normal-case  me-1">
                SHOW TICKET
              </button>
            </Link>
            <button className="btn btn-primary normal-case me-1">
              CUSTOMER
            </button>
          </div>
        </div>
      </div>

      {/* upload flight from */}
      <div className="mx-auto my-8 py-10 px-9 w-1/2 text-center border-2 rounded-md ">
        <h3 className="text-xl mb-8 text-slate-700">Flight Information</h3>
        <form onSubmit={HandleAddFlight} className="space-y-5">
          <div className="flex gap-5">
            <input
              type="text"
              placeholder="From"
              name="from"
              className="input input-bordered bg-slate-200 block w-full  "
              required
            />

            <input
              type="text"
              placeholder="To"
              name="to"
              className="input input-bordered bg-slate-200 block w-full  "
              required
            />
          </div>
          <div className="flex gap-5">
            <input
              type="text"
              placeholder="Price"
              name="price"
              className="input input-bordered bg-slate-200 block w-full  "
              required
            />
            <input
              type="text"
              placeholder="Journey Time"
              name="jourTime"
              className="input input-bordered bg-slate-200 block w-full  "
              required
            />
            <select
              className="select  bg-slate-200 w-full max-w-xs"
              name="category"
            >
              <option>Economy</option>
              <option>Fast Class</option>
              <option>Premium</option>
              <option>Business</option>
            </select>
          </div>
          <div className="flex gap-5">
            <input
              type="text"
              placeholder="Departure Date"
              name="dep"
              className="input input-bordered bg-slate-200 block w-full  "
              required
            />
            <input
              type="text"
              placeholder="Arrival Date"
              name="arr"
              className="input input-bordered bg-slate-200 block w-full  "
              required
            />
          </div>
          <input
            type="text"
            placeholder="Airport"
            name="airport"
            className="input input-bordered bg-slate-200 block w-full  "
            required
          />
          <div className="flex gap-5">
            <input
              type="text"
              placeholder="Departure Time"
              name="depTime"
              className="input input-bordered bg-slate-200 block w-full  "
              required
            />
            <input
              type="text"
              placeholder="Arrival Time"
              name="arrTime"
              className="input input-bordered bg-slate-200 block w-full  "
              required
            />
          </div>

          <div className="flex mx-auto space-x-3 md:w-72">
            <input
              className="btn btn-outline btn-secondary w-full normal-case"
              type="submit"
              value="Add Flight"
            />
          </div>
          <div className="text-sm ">
            <span>Check the flight list? </span>
            <span className="text-green-600 underline">
              {" "}
              <Link to="/admin"> Go</Link>
            </span>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AdminAdd;
