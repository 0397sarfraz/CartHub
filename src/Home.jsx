import React from 'react'
import Cart from './Cart'

const Home = ({ products }) => {
  return (
    <div className='grid grid-cols-4 gap-4 p-4'>
        {products.map(product => (
         <Cart key={product.id} product={product} />
        ))}
    </div>
  )
}

export default Home