import React from 'react';
import { Link, useLoaderData } from 'react-router-dom';
import Swal from 'sweetalert2';

const UpdateTicket = () => {

    const toy = useLoaderData();
    console.log(toy._id);

    const handleUpdateBtn = event => {

        event.preventDefault();
        const form = event.target;
        
        const phn = form.phone.value;
        const flight_class_type = form.passport.value;
        const airport_name = form.airport.value;
        const departure_date = form.dat.value;
        const toyDetails = { phn, flight_class_type, airport_name, departure_date};
        

        

        fetch(`http://localhost:5000/ticket/${toy._id}`, {
            method: 'PUT',
            headers: {
                'content-type': 'application/json'
            },
            body: JSON.stringify(toyDetails)
        })
            .then(res => res.json())
            .then(data => {
                // console.log(data);
                if(data.modifiedCount > 0){

                    Swal.fire({
                        title: 'Ticket Updated Successful!',
                        text: 'Do you want to continue',
                        icon: 'success',
                        confirmButtonText: 'Continue'
                      })

                }

            })

        }

    
    return (
        <div className='w-full'>
            <div className='w-1/2 mx-auto my-10 border-2 p-8 text-center rounded-lg'>
                <div>
                <h3 className='text-xl my-8 text-slate-700'>Update Information</h3>
                </div>
                <form onSubmit={handleUpdateBtn} className='space-y-5'>

                    <div className='flex gap-5'>
                        <input type="text" placeholder="Phone" defaultValue={toy.phn} name='phone' className="input input-bordered input-secondary block w-full bg-slate-100 " required />

                        <input type="text" placeholder="Flight Class" defaultValue={toy.flight_class_type} name='passport' className="input input-bordered input-secondary block w-full bg-slate-100 " required />
                        
                    </div>
                    <input type="text" placeholder="Airport Location" defaultValue={toy.airport_name} name='airport' className="input input-bordered input-secondary block w-full bg-slate-100 " required />

                    <input type="date" id="birthday" name="dat" className="input input-bordered input-secondary block w-full bg-slate-100 "></input>

                    <div className='flex mx-auto space-x-3 md:w-72'>
                        <input className="btn btn-outline btn-secondary w-full normal-case" type="submit" value="Update" />
                        
                    </div>
                    <div className='text-sm '>
                        <span>Check the Ticket list? </span>
                        <span className='text-green-600 underline'> <Link to='/dash'> Go</Link></span>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default UpdateTicket;