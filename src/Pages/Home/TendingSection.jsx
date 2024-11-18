import React, { useEffect, useState } from 'react';
import Card from './Card';

const TendingSection = () => {

    const [tendingData, setTendingData] = useState([]);

    useEffect(()=>{
        fetch('http://localhost:5000/flight')
        .then(response =>response.json())
        .then(data=>setTendingData(data))

    },[])

    return (
        <div className='md:px-36 py-14'>
            <div className='pb-8'>
                <h3 className='text-2xl text-blue-950 font-semibold border-s-4 border-orange-400 px-3'>Trending in Dhaka</h3>
            </div>

            <div className='grid grid-cols-4 gap-4'>

            {/* {tendingData.map((item)=>(
               <Card key={item._id} item={item}></Card>
            ))} */}

            </div>
            
        </div>
    );
};

export default TendingSection;