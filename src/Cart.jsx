import React from 'react'
import { MdAddShoppingCart } from "react-icons/md";
import { useContext } from 'react';
import { CartContext } from './CartContext';

const Cart = ({ product }) => {
    const {addToCart} = useContext(CartContext)
    return (
        <div key={product.id} className='border p-4 rounded shadow hover:shadow-lg transition duration-300 hover:scale-105'>
            <img src={product.image} alt={product.title} className='w-full h-48 object-contain' />
            <h2 className='text-lg font-bold'>{product.title}</h2>
            <p className='text-xl font-bold'>${product.price.toFixed(2)}</p>
           <div className='flex justify-end'>
             <button onClick={() => addToCart(product)} className=' flex items-center cursor-pointer  gap-2 hover: bg-indigo-500 text-white py-2 px-4 rounded hover:bg-indigo-600 transition duration-300'>
                <MdAddShoppingCart /> Add to Cart
            </button>
            </div>
        </div>
    )
}

export default Cart