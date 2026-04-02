import React from 'react';
import { FaCheck } from 'react-icons/fa6';

const Pricing = () => {
    return (
        <div className='lg:mb-40 mb-10 w-10/12 lg:max-w-7xl mx-auto'>
            <div className=''>
                <div className='text-center my-10 mb-15 space-y-5'>
                    <h1 className='text-5xl font-bold'>Simple, Transparent Pricing</h1>
                    <p className='text-[1rem] text-gray-500  leading-[20px]'>
                        Choose the plan that fits your needs. Upgrade or downgrade anytime.
                    </p>
                </div>
            </div>
            <div className='grid md:grid-cols-2 lg:grid-cols-3 gap-10'>
                <div className=' p-5   border-2 border-gray-300 shadow-xl rounded-2xl flex flex-col hover:-translate-y-4 transition-all ease-in duration-250'>
                    <div className='space-y-5 flex-1'>
                        <h1 className='text-3xl font-bold'>Starter</h1>
                        <p className='text-gray-500'>Perfect for getting started</p>
                        <p><span className='text-5xl font-bold'>$0</span> / <span className='text-xl text-gray-500'>Month</span> </p>
                        <div className='text-gray-500'>
                            <p className='flex items-center gap-3'><span><FaCheck className='text-amber-500' /></span> <span>Access to 10 free tools</span></p>
                            <p className='flex items-center gap-3'><span><FaCheck className='text-amber-500' /></span> Basic templates</p>
                            <p className='flex items-center gap-3'><span><FaCheck className='text-amber-500' /></span> Community support</p>
                            <p className='flex items-center gap-3'><span><FaCheck className='text-amber-500' /></span> 1 project per month</p>
                        </div>
                    </div>
                    <button className='btn btn-primary text-white w-full rounded-4xl py-6 text-xl'>Get Started Free</button>
                </div>
                <div className='relative hover:-translate-y-4 transition-all ease-in duration-250'>
                    <p className='bg-[#FEF3C6] text-[#BB4D00] p-1 w-28 text-center rounded-4xl absolute -top-5 left-29.5 lg:left-38'>Most Popular</p>
                    <div className='p-5 space-y-5   shadow-xl rounded-2xl bg-blue-700 text-white'>
                        <h1 className='text-3xl font-bold'>Pro</h1>
                        <p className='text-white'>Best for professionals</p>
                        <p><span className='text-5xl font-bold'>$29</span> / <span className='text-xl text-white'>Month</span> </p>
                        <div className='text-white'>
                            <p className='flex items-center gap-3'><span><FaCheck className='text-white' /></span> <span>Access to all premium tools</span></p>
                            <p className='flex items-center gap-3'><span><FaCheck className='text-white' /></span> Unlimited templates</p>
                            <p className='flex items-center gap-3'><span><FaCheck className='text-white' /></span>Priority support</p>
                            <p className='flex items-center gap-3'><span><FaCheck className='text-white' /></span> Unlimited projects</p>
                            <p className='flex items-center gap-3'><span><FaCheck className='text-white' /></span> Cloud sync</p>
                            <p className='flex items-center gap-3'><span><FaCheck className='text-white' /></span>Advanced analytics</p>
                        </div>
                        <button className='btn bg-white text-blue-700 w-full rounded-4xl py-6 text-xl'>Start Pro Trial</button>
                    </div>
                </div>
                <div className=' p-5 space-y-5  border-2 border-gray-300 shadow-xl rounded-2xl hover:-translate-y-4 transition-all ease-in duration-250'>
                    <h1 className='text-3xl font-bold'>Enterprise</h1>
                    <p className='text-gray-500'>For teams and businesses</p>
                    <p><span className='text-5xl font-bold'>$99</span> / <span className='text-xl text-gray-500'>Month</span> </p>
                    <div className='text-gray-500'>
                        <p className='flex items-center gap-3'><span><FaCheck className='text-amber-500' /></span> <span>Everything in Pro</span></p>
                        <p className='flex items-center gap-3'><span><FaCheck className='text-amber-500' /></span> Team collaboration</p>
                        <p className='flex items-center gap-3'><span><FaCheck className='text-amber-500' /></span> Custom integrations</p>
                        <p className='flex items-center gap-3'><span><FaCheck className='text-amber-500' /></span> Dedicated support</p>
                        <p className='flex items-center gap-3'><span><FaCheck className='text-amber-500' /></span> SLA guarantee</p>
                        <p className='flex items-center gap-3'><span><FaCheck className='text-amber-500' /></span>Custom branding</p>
                    </div>
                    <button className='btn btn-primary text-white w-full rounded-4xl py-6 text-xl'>Contact Sales</button>
                </div>
            </div>
        </div>
    );
};

export default Pricing;