import { createContext, useState } from "react";

export const CartContext=createContext()
export const CartProvider=({children})=>{
    const [cartCount, setCartCount]=useState(0)
    const [cartItems, setCartItems]=useState([])
    const addToCart=(product)=>{
        setCartCount(cartCount + 1)
        setCartItems([...cartItems, product])
    }
    return (
        <CartContext.Provider value={{cartCount, addToCart, cartItems}}>
            {children}
        </CartContext.Provider>
    )
}