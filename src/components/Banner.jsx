import React from 'react';
import bannerImg from '../assets/products/banner.png'
import { PiVideoFill } from 'react-icons/pi';
import { FaPlayCircle } from 'react-icons/fa';
import { LuCircleDotDashed } from 'react-icons/lu';

const Banner = () => {
    return (
        <>
            <div>
                <div className='flex flex-wrap justify-between items-center my-8 lg:my-20 w-11/12 lg:max-w-7xl mx-auto'>
                    <div className='space-y-5'>
                        <p className='mx-auto lg:mx-0 w-85 text-lg py-2 justify-center flex items-center gap-2 rounded-4xl bg-sky-400 text-blue-800 font-semibold'>
                            <LuCircleDotDashed className='' /> New AI-Powered Tools Available</p>
                        <h1 className='max-w-2xl text-center lg:text-left text-4xl lg:text-7xl font-bold'>Supercharge Your Digital Workflow</h1>
                        <p className='text-gray-400 text-center lg:text-left'>Access premium AI tools, design assets, templates, and productivity <br className='hidden lg:flex ' />
                            software—all in one place. Start creating faster today. <br className='hidden lg:flex' />
                            Explore Products
                        </p>
                        <div className='mb-5 lg:mb-0'>
                            <button className='btn rounded-4xl w-42 btn-primary mr-4'>Explore Products</button>
                            <button className='btn rounded-4xl w-42 btn-outline btn-primary'><FaPlayCircle /> Watch Demo</button>
                        </div>
                    </div>
                    <div className=''>
                        <img className='hover:scale-110 transition-all ease-in duration-200 w-100 shadow-xl' src={bannerImg} alt="" />
                    </div>
                </div>
            </div>
        </>
    );
};

export default Banner;