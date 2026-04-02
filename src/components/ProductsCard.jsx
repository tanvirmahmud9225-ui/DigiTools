import React, { useState } from 'react';
import { FaCheck } from 'react-icons/fa6';
import ProductFeatures from './ProductFeatures';
import { toast } from 'react-toastify';

const ProductsCard = ({ product, carts, setCarts }) => {
    const [selected, setSelected] = useState(false)


    const handleSubscribed = () => {

        const isFound = carts.find(cart => cart.id === product.id)
        if (isFound) {
            toast.error('this item already in cart', {
                autoClose: 1000
            })
            return
        }

        setSelected(true)

        toast.success("item is added to cart", {
            autoClose: 1500
        })
        setCarts([...carts, product])
    }


    return (
        <div>
            <div className=''>
                <div
                    className='shadow-lg border-2 border-gray-300 rounded-2xl p-5  space-y-4 lg:max-w-100 max-w-92 
                    hover:scale-105 transition-all ease-in duration-300'>
                    <div className='mb-0 text-right'>
                        <p className={`badge badge-soft ${product.tagType === 'best_seller' && `badge-primary border-primary`} ${product.tagType === 'popular' && `badge-success border-success`} ${product.tagType === 'new' && `badge-info border-info`}`}>{product.tag}</p>
                    </div>

                    <div
                        className='border-2 border-gray-300 p-2.5 rounded-full 
                            w-14 h-14 flex justify-cente items-center'>
                        <img className=' ' src={product.icon} alt="" />
                    </div>

                    <h1 className='font-bold text-[1.5rem]'>{product.name}</h1>
                    <p className='text-[1rem] text-gray-500'>{product.description}</p>
                    <p><span className='font-bold text-[1.4rem]'>${product.price}</span>/Mo</p>

                    <div>
                        {
                            product.features.map((feature, ind) => <ProductFeatures key={ind} feature={feature} />)
                        }
                    </div>

                    <button
                        onClick={() => handleSubscribed()}
                        className={`btn w-full rounded-4xl ${selected ? `bg-amber-500 text-white` : `btn-primary`}`}>{selected ? "Add To Cart" : "Buy Now"}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProductsCard;