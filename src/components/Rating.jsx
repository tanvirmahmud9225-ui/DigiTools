import React from 'react';

const Rating = () => {
    return (
        <div className='bg-linear-to-r from-[#4F39F6] to-[#9514FA] lg:py-20 py-10 lg:mb-30'>
            <div className='max-w-7xl flex-wrap mx-auto flex flex-col lg:flex-row gap-6 justify-center items-center lg:gap-25'>
                <div className='text-white'>
                    <h1 className='text-white text-6xl font-bold mb-2'>50K+</h1>
                    <p className='text-xl font-extralight'>Active User</p>
                </div>
                <div className="divider divider-vertical lg:divider-horizontal  divider-warning "></div>

                <div className='text-white'>
                    <h1 className='text-white text-6xl font-bold mb-2'>200+</h1>
                    <p className='text-xl font-extralight'>Premium Tools</p>
                </div>
                <div className="divider divider-vertical lg:divider-horizontal  divider-warning "></div>


                <div className='text-white'>
                    <h1 className='text-white text-6xl font-bold mb-2'>4.9</h1>
                    <p className='text-xl font-extralight'>Rating</p>
                </div>
            </div>
        </div>
    );
};

export default Rating;