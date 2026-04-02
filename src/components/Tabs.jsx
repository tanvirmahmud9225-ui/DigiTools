import React from 'react';

const Tabs = ({tab, setTab, carts}) => {
    return (
        <div>
            <div className='flex justify-center items-center mb-10 border-2 border-gray-300 w-88 mx-auto py-1 rounded-4xl gap-5'>
                <p
                    onClick={() => setTab('product')}
                    className={`${tab === 'product' && `bg-primary text-white`} btn w-40 rounded-4xl btn-xl`}>Products</p>
                <p
                    onClick={() => setTab('cart')}
                    className={`${tab === 'cart' && `bg-primary text-white`} btn w-40 rounded-4xl btn-xl`}>Cart ({carts.length})</p>
            </div>
        </div>
    );
};

export default Tabs;