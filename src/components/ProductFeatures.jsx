import React from 'react';
import { FaCheck } from 'react-icons/fa6';

const ProductFeatures = ({ feature }) => {
    return (
        <div>
            <p className='flex items-center gap-3 text-[1rem] text-gray-500'>
                <FaCheck className='text-amber-500' />
                {feature}
            </p>
        </div>
    );
};

export default ProductFeatures;