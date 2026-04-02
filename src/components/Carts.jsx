import React from 'react';
import { BsCart2 } from 'react-icons/bs';
import { toast } from 'react-toastify';

const Carts = ({ carts, setCarts }) => {

    const newBalance = carts.reduce((sum, item) => sum + item.price, 0)

    const handleCheckOut = () => {
        setCarts([])
        toast.success("Payment Successful", {
            autoClose: 1500
        })
    }

    const handleDeleteCart = (filterCart) => {
        const stayCarts = carts.filter(cart => cart.id !== filterCart.id)
        setCarts(stayCarts)
        toast.success("successfully removed this item", {
            autoClose: 1300
        })

    }



    return (
        <div className='w-11/12 lg:max-w-7xl mx-auto mb-40 border-2 border-gray-300 rounded-2xl px-10 py-5'>
            <h1 className='text-4xl font-bold mb-10'>Your Carts</h1>
            {
                carts.length === 0 ?
                    <div className='text-center bg-sky-200 rounded-3xl py-10 space-y-8'>
                        <BsCart2 className='w-30 h-30 mx-auto text-gray-500' />
                        <h1 className='text-3xl font-bold mb-2 text-gray-500'>Your Cart Is Empty</h1>
                    </div>
                    :
                    <div className='space-y-5'>
                        <div className='space-y-5'>
                            {
                                carts.map(cart =>
                                    <div key={cart.id} className='flex flex-col lg:flex-row gap-2 items-center justify-between shadow-sm bg-base-300 rounded-2xl p-4  lg:p-5'>
                                        <div className='flex flex-col lg:flex-row items-center gap-3'>
                                            <div
                                                className='border-2 border-gray-300 p-2.5 rounded-full w-14 h-14 flex justify-center'>
                                                <img className=' ' src={cart.icon} alt="" />
                                            </div>
                                            <div className='flex flex-col justify-center items-center lg:items-baseline gap-2'>
                                                <h1 className='font-bold lg:text-2xl'>{cart.name}</h1>
                                                <p className='text-gray-500 font-bold'>${cart.price}</p>
                                            </div>
                                        </div>
                                        <div>
                                            <button
                                                onClick={() => handleDeleteCart(cart)}
                                                className=' btn text-black lg:btn-lg btn-success font-bold'>remove</button>
                                        </div>
                                    </div>
                                )
                            }
                        </div>
                        <div className='flex justify-between border-2 border-gray-300 p-5 rounded-2xl text-2xl font-bold b'>
                            <h1>Total</h1>
                            <p>$ {newBalance}</p>
                        </div>

                        {/* <div className='flex justify-center items-center border-2 border-gray-300 p-5 rounded-2xl text-2xl font-bold '>
                            <h1 className='text-3xl'>Proceed to Checkout</h1>
                        </div> */}
                        <button
                            onClick={handleCheckOut}
                            className='btn btn-primary w-full text-white text-2xl font-bold py-7npm rounded-4xl'>
                            Proceed to Checkout
                        </button>

                    </div>
            }
        </div>
    );
};

export default Carts;