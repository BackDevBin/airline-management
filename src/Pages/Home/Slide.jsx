import React from 'react';

const Slide = () => {

    const divStyle = {
        width: 'auto', // Set your desired width
        height: '480px', // Set your desired height
        backgroundColor: '#e0e0e0', // Set a background color if you want a solid color
        backgroundImage: 'url("https://i.ibb.co/jhswQXd/B2-0-SAA-Desktop-Masthead-Shanghai-v3.webp")', 
        backgroundSize: 'cover', 
        backgroundPosition: 'center', 
      };

    return (
        <div style={divStyle} >

            <div className='text-white px-8 md:px-36 pt-20'>
                <h1 className='text-3xl pb-5'>Welcome to World Class</h1>
                <p className='max-w-60 pb-4'> The warmth of a family dinner with a family you've just met - we know the feeling.</p>
                <button className='border py-1.5 px-7 rounded uppercase text-sm'>Discover More</button>
            </div>
            
        </div>
    );
};

export default Slide;