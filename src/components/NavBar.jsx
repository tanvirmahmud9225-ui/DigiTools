import React from 'react';

import cartImg from '../assets/products/shopping-cart.png'
import { FaCartShopping } from 'react-icons/fa6';
import Carts from './Carts';
import { CiMenuBurger } from 'react-icons/ci';
import { LuMenu } from 'react-icons/lu';


const NavBar = ({ carts, setTab }) => {


    return (
        <div className='border-b-2 border-gray-300 py-4 sticky top-0 bg-white z-10'>
            <div className="w-11/12 lg:max-w-7xl mx-auto flex flex-col lg:flex-row space-y-3 lg:space-y-0 flex-wrap justify-between items-center">
                <div className="">
                    <a className=" text-4xl text-center text-primary font-bold" href='../App.jsx'>DigiTools</a>
                </div>
                <div className="">
                    <ul className="flex gap-x-6 lg:gap-4 justify-center items-center flex-wrap">
                        <li><a>Products</a></li>
                        <li><a>Features</a></li>
                        <li><a>Pricing</a></li>
                        <li><a>Pricing</a></li>
                        <li><a>Testimonials</a></li>
                        <li><a>FAQ</a></li>
                    </ul>
                </div>
                <div className="flex items-center gap-6 text-[1rem]">
                    <div
                        onClick={() => setTab('cart')}
                        className='relative cursor-pointer'>
                        <FaCartShopping className='text-[1.8rem]' />
                        {
                            carts.length === 0 ? '' : <h1 className='bg-amber-900 text-white w-7 h-7 text-xl font-bold rounded-full flex justify-center items-center absolute -top-3.5 left-4'>{carts.length}</h1>
                        }
                    </div>
                    <p>Login</p>
                    <a className="btn btn-primary rounded-4xl text-white text-[1rem] px-6">Get Started</a>
                </div>
            </div>
        </div>
    );
};

export default NavBar;