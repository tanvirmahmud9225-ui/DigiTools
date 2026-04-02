import React from 'react';

import { FiPackage, FiUser } from 'react-icons/fi';
import { Rocket } from 'lucide';
import { RocketIcon } from 'lucide-react';


const GetStarted = () => {
    return (
        <div className='lg:mb-40 w-10/12 lg:max-w-7xl mx-auto '>
            <div className=''>
                <div className='text-center my-15 space-y-5'>
                    <h1 className='text-5xl font-bold'>Get Started in 3 Steps</h1>
                    <p className='text-[1rem] text-gray-500  leading-[20px]'>
                        Start using premium digital tools in minutes, not hours.
                    </p>
                </div>
            </div>
            <div className='grid lg:grid-cols-3 gap-5 lg:gap-20 '>
                <div className='border border-gray-300 shadow-lg  p-5 space-y-8 text-center rounded-xl hover:scale-110 transition-all ease-in duration-200'>
                    <div className=''>
                        <p className='bg-blue-700 w-9 h-9 flex justify-center items-center justify-self-end rounded-full text-white'>01</p>
                    </div>
                    <div className='bg-sky-200 h-18 w-18 flex justify-center items-center rounded-full mx-auto'>
                        <FiUser className='text-blue-800 text-5xl' />
                    </div>
                    <h1 className='text-2xl font-bold'>Create Account</h1>
                    <p className='text-gray-500 mb-5'>Sign up for free in seconds. No credit card required to get started.</p>
                </div>
                <div className='border border-gray-300 shadow-lg  p-5 space-y-8 text-center rounded-xl hover:scale-110 transition-all ease-in duration-200'>
                    <div className=''>
                        <p className='bg-blue-700 w-9 h-9 flex justify-center items-center justify-self-end rounded-full text-white'>02</p>
                    </div>
                    <div className='bg-sky-200 h-18 w-18 flex justify-center items-center rounded-full mx-auto'>
                        <FiPackage className='text-blue-800 text-5xl' />
                    </div>
                    <h1 className='text-2xl font-bold'>Choose Products</h1>
                    <p className='text-gray-500 mb-5'>Browse our catalog and select the tools <br /> that fit your needs.</p>
                </div>
                <div className='border border-gray-300 shadow-lg  p-5 space-y-8 text-center rounded-xl hover:scale-110 transition-all ease-in duration-200'>
                    <div className=''>
                        <p className='bg-blue-700 w-9 h-9 flex justify-center items-center justify-self-end rounded-full text-white'>03</p>
                    </div>
                    <div className='bg-sky-200 h-18 w-18 flex justify-center items-center rounded-full mx-auto'>
                        <RocketIcon className='text-blue-800 size-11' />
                    </div>
                    <h1 className='text-2xl font-bold'>Create Account</h1>
                    <p className='text-gray-500 mb-5'>Download and start using your premium <br /> tools immediately.</p>
                </div>
            </div>
        </div>
    );
};

export default GetStarted;