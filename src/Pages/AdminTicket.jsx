import React, { useEffect, useState } from "react";
import { Link, useLoaderData } from "react-router-dom";
import Swal from "sweetalert2";

const AdminTicket = () => {
  const [userOwnToys, setUserOwnToys] = useState([]);
  const allTicket = useLoaderData();

  useEffect(() => {
    setUserOwnToys(allTicket);
  }, []);

  const handleDeleteBtn = (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this Ticket!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      if (result.isConfirmed) {
        fetch(`http://localhost:5000/ticket/${id}`, {
          method: "DELETE",
        })
          .then((res) => res.json())
          .then((data) => {
            console.log(data);
            if (data.deletedCount > 0) {
              let remain = userOwnToys.filter((ownToy) => ownToy._id !== id);
              setUserOwnToys(remain);
            }
          });

        Swal.fire("Deleted!", "Your Ticket has been deleted.", "success");
      }
    });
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
              <h3 className="btn btn-primary normal-case  me-1">SHOW FLIGHT</h3>
            </Link>
            <Link to="/add">
              <button className="btn btn-primary normal-case  me-1">
                ADD FLIGHT
              </button>
            </Link>

            <button className="btn btn-outline btn-primary normal-case  me-1">
              SHOW TICKET
            </button>

            <button className="btn btn-primary normal-case me-1">
              CUSTOMER
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          {userOwnToys.map((toy) => (
            <div
              key={toy._id}
              className="border-2 border-slate-500 mb-4 py-4 px-2"
            >
              <div className="flex place-items-center pb-1 px-2 pt-1">
                <p className="text-slate-700 font-semibold  min-w-28 text-center">
                  Ticket Number:
                </p>
                <p className="text-slate-500 font-semibold bg-slate-100 px-2 text-center">
                  {toy._id}
                </p>
              </div>

              <div className="bg-slate-200 flex gap-4 px-1 place-items-center pt-1">
                <div>
                  <div className="flex gap-2">
                    <div className="flex gap-2 place-items-center pb-2">
                      <p className="text-slate-700 font-semibold  min-w-28 text-center">
                        Destination :
                      </p>
                      <p className="text-slate-500 font-semibold bg-slate-100 py-1 px-2 text-center  min-w-40">
                        {toy.to_location}
                      </p>
                    </div>
                    <div className="flex gap-2 place-items-center pb-2">
                      <p className="text-slate-700 font-semibold text-center min-w-28 ">
                        Airport :
                      </p>
                      <p className="text-slate-500 font-semibold bg-slate-100 py-1 px-2 text-center min-w-40">
                        {toy.airport_name}
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <div className="flex gap-2 place-items-center pb-2">
                      <p className="text-slate-700 font-semibold  min-w-28 text-center">
                        Depart. Date:
                      </p>
                      <p className="text-slate-500 font-semibold bg-slate-100 py-1 px-2 text-center  min-w-40">
                        {toy.departure_date}
                      </p>
                    </div>
                    <div className="flex gap-2 place-items-center pb-2">
                      <p className="text-slate-700 font-semibold text-center min-w-28 ">
                        Time :
                      </p>
                      <p className="text-slate-500 font-semibold bg-slate-100 py-1 px-2 text-center min-w-40">
                        {toy.departure_time}
                      </p>
                    </div>
                  </div>
                </div>

                <div>
                  <div className="flex gap-2 place-items-center pb-2 ">
                    <p className="text-slate-700 font-semibold  min-w-28 text-center">
                      Payment Method:
                    </p>
                    <p className="text-slate-500 font-semibold bg-slate-100 py-1 px-2 text-center  min-w-40">
                      MasterCard
                    </p>
                  </div>
                  <div className="flex gap-2 place-items-center pb-2">
                    <p className="text-slate-700 font-semibold text-center min-w-28 ">
                      Payment Status :
                    </p>
                    <p className="text-slate-500 font-semibold bg-slate-100 py-1 px-2 text-center min-w-40">
                      Completed
                    </p>
                  </div>
                </div>

                <div className="mx-auto bg-lime-300">
                  <button className="btn btn-success me-4">
                    Accept Request
                  </button>

                  <button
                    onClick={() => handleDeleteBtn(toy._id)}
                    className="btn btn-error"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AdminTicket;
