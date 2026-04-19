import React from 'react'
import { useContext } from 'react'
import { CartContext } from './CartContext'
const CartList = () => {
    const { cartItems } = useContext(CartContext)
    const totalPrice = cartItems.reduce((total, item) => total + item.price, 0)

  return (
    <div className='p-4'>
        <h2 className='text-2xl font-bold mb-4'>Cart List</h2>
        {cartItems.length === 0 && <p>Your cart is empty.</p> }
        {cartItems.map((item, index)=>(
            <div key={index} className='border p-4 rounded mb-4 flex items-center gap-4'>
                <img src={item.image} alt={item.title} className='w-16 h-16 object-contain' />
                <div>
                    <h3 className='text-lg font-bold'>{item.title}</h3>
                    <p className='text-xl font-bold'>${item.price.toFixed(2)}</p>
                </div>
            </div>

        ))}
        <div className='text-right mt-4'>
            <p className='text-xl font-bold'>Total: ${totalPrice.toFixed(2)}</p>
        </div>
    </div>
  )
}

export default CartList