import React from 'react';
import Tabs from './Tabs';

const DigitalTools = ({ tab, setTab ,carts}) => {
    return (
        <div className='mb-10 max-w-7xl mx-auto'>
            <div className='text-center my-10 space-y-5'>
                <h1 className='text-5xl font-bold'>Premium Digital Tools</h1>
                <p className='text-[1rem] text-gray-500  leading-[20px]'>Choose from our curated collection of premium digital products designed <br /> to boost your productivity and creativity.</p>
            </div>
            <Tabs tab={tab} setTab={setTab} carts={carts} />
        </div>
    );
};

export default DigitalTools;