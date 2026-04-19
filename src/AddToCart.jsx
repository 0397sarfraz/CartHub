import {FaShoppingCart} from "react-icons/fa";
import { useContext } from 'react';
import { CartContext } from './CartContext';
import { useNavigate } from "react-router-dom";

const AddToCart = () => {
    const {cartCount} = useContext(CartContext)
    const navigate = useNavigate()
  return (
    <div className='flex items-center relative' onClick={() => navigate('/cart')}>
        <FaShoppingCart className='text-3xl text-white' /> 
        <span className='absolute top-1 right-2 text-gray-800 rounded-full text-xs font-bold'>{cartCount}</span>
    </div>
  )
}

export default AddToCart