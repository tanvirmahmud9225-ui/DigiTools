import React from 'react';
import { FaInstagram, FaRegCopyright, FaSquareFacebook, FaXTwitter } from 'react-icons/fa6';

const Footer = () => {
    return (
        <div className='bg-[#101727] text-white'>
            <div className='w-11/12 lg:max-w-7xl mx-auto'>
                <div className='grid lg:grid-cols-6 gap-15 lg:py-20 py-10'>
                    <div className='col-span-2 '>
                        <h1 className='text-4xl font-bold mb-3'>DigiTools</h1>
                        <p className='leading-6 font-extralight text-sm'>Premium digital tools for creators, <br /> professionals, and businesses. Work smarter <br /> with our suite of powerful tools.</p>
                    </div>
                    <div className=''>
                        <ul className='text-sm space-y-3'>
                            <li className='text-lg font-bold'>Product</li>
                            <li>Features</li>
                            <li>Pricing</li>
                            <li>Templates</li>
                            <li>Integrations</li>
                        </ul>
                    </div>
                    <div>
                        <ul className='text-sm space-y-3'>
                            <li className='text-lg font-bold'>Product</li>
                            <li>Features</li>
                            <li>Pricing</li>
                            <li>Templates</li>
                            <li>Integrations</li>
                        </ul>
                    </div>
                    <div>
                        <ul className='text-sm space-y-3'>
                            <li className='text-lg font-bold'>Product</li>
                            <li>Features</li>
                            <li>Pricing</li>
                            <li>Templates</li>
                            <li>Integrations</li>
                        </ul>
                    </div>
                    <div className=''>
                        <h1 className='mb-2 text-2xl font-bold'>Social Links</h1>
                        <div className='flex gap-5 items-center'>
                            <FaInstagram className='bg-white text-black p-1.5 size-8 rounded-full' />
                            <FaSquareFacebook className='bg-white text-black p-1.5 size-8 rounded-full' />
                            <FaXTwitter className='bg-white text-black p-1.5 size-8 rounded-full' />
                        </div>
                    </div>
                </div>
                <div className='flex flex-col lg:flex-row gap-3 lg:gap-0 items-center lg:justify-between py-6 border-t-2 border-gray-600 text-gray-400'>
                    <h1 className='flex items-center gap-1'><FaRegCopyright /> 2026 Digitools. All rights reserved.</h1>
                    <div className='flex items-center gap-10 lg:gap-6'>
                        <p>Privacy Policy</p>
                        <p>Terms of Service</p>
                        <p>Cookies</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Footer;