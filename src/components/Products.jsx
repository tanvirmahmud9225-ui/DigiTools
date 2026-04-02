import React, { use, useState } from 'react';
import ProductsCard from './ProductsCard';
import Tabs from './Tabs';

const Products = ({ promiseData, carts, setCarts }) => {
    const productsData = use(promiseData)

    return (
        <div className='lg:mb-40 max-w-7xl mx-auto'>

            <div className='max-w-7xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-10 place-items-center'>
                {
                    productsData.map(product => <ProductsCard
                        carts={carts}
                        setCarts={setCarts}
                        key={product.id}
                        product={product} />)
                }
            </div>
        </div>
    );
};

export default Products;