import React from 'react';

const Card = ({ item }) => {



    

    return (
        <div >
            {item && (
                <>
                    <div className='relative'>
                        <img src={item.url} className="shadow-xl rounded-md h-72" alt="" />

                        <div className='absolute bottom-0 left-0 right-0 bg-gradient-to-b from-transparent to-black opacity-100 h-28'>

                        </div>

                        <div className='absolute bottom-4 left-4 right-4 text-gray-50 border-b pb-3 '>
                            <h3 className='text-2xl font-semibold'>{item.name}</h3>
                            <p >{item.class}</p>
                            <div className='flex items-center'>
                                <p className='text-yellow-500 font-bold'>|</p>
                            <p className='px-1'> from <span className='font-semibold px-1'>BDT {item.amount}</span></p>
                            </div>
                        </div>

                    </div>

                </>
            )}



        </div>
    );
};

export default Card;