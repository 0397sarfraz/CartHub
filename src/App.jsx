import React, { useEffect, useState } from 'react'
import { BrowserRouter, Link, Route, Router, Routes } from 'react-router-dom'
import Home from './Home'
import AddToCart from './AddToCart'
import { CartProvider } from './CartContext'
import CartList from './CartList'

const App = () => {

  const [products, setProducts] = useState([])

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
    .then(res=>res.json())
    .then(data=> setProducts(data))
  }, [])

  console.log(products)
  return (
    <CartProvider>
    <BrowserRouter>
      <nav className='flex justify-between items-center bg-indigo-400 px-4'>
        <h1 className='text-2xl font-bold'>CartHub</h1>

        <div className="flex items-center">
          <Link className='p-4 hover:bg-indigo-500 inline-block' to="/">Home</Link>
         <AddToCart />
        </div>
      </nav>
      <Routes>
        <Route path="/" element={<Home products={products} />} />
        <Route path='/cart' element={<CartList />} />
      </Routes>
    </BrowserRouter>
    </CartProvider>
  )
}

export default App