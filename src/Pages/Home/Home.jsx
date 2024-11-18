import React from 'react';
import Slide from './Slide';
import FlyFrom from './FlyFrom';
import TendingSection from './TendingSection';



const Home = () => {
    return (
        <div  className='bg-slate-100'>
           <Slide></Slide>
           <FlyFrom></FlyFrom>
           <TendingSection></TendingSection>

           
        </div>
    );
};

export default Home;