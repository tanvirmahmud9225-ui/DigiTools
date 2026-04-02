import React from 'react';

const WorkFlow = () => {
    return (
        <div className='bg-linear-to-r from-[#4F39F6] to-[#9514FA] lg:py-30 py-10'>
            <div className='w-11/12 lg:max-w-7xl flex-wrap mx-auto flex flex-col gap-5 justify-center items-center text-white text-center'>
                <h1 className='text-3xl lg:text-5xl font-extrabold'>Ready to Transform Your Workflow?</h1>
                <p className='font-extralight'>Join thousands of professionals who are already using Digitools to work smarter. <br className='hidden lg:flex' /> Start your <br className='lg:hidden'/> free trial today.</p>
                <div className=''>
                    <button className='btn text-[#9514FA] border-none w-32 rounded-4xl shadow-none mr-4'>Explore</button>
                    <button className='btn bg-transparent text-white w-32 rounded-4xl shadow-none'>View Pricing</button>
                </div>
                <p className='font-thin'>14-day free trial • No credit card required • Cancel anytime</p>
            </div>
        </div>
    );
};

export default WorkFlow;