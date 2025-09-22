import React, { useState } from "react";
import { CartItem } from "./CartItem";
import {Total} from "./Total"

let cartItems = [
  { id: 1, label: "Noodles", quantity: 1, price: 120 },
  { id: 2, label: "Biryani", quantity: 1, price: 250 },
  { id: 3, label: "Soup", quantity: 1, price: 100 }
];

export const CartContainer = () => {

    const [cart,setCart] = useState(cartItems);

    const totalPrice = cart.reduce(function(bag,item){
        return (bag+(item.price * item.quantity))
    },0);

    const changeQuantity = (id,value) =>{
        let updateCart = cart.map((item)=>{

            let newQuantity = item.quantity+value;
                newQuantity = newQuantity >0 ? newQuantity : 0;

            return (item.id === id ? {...item,quantity : newQuantity} : item)
        });
        setCart(updateCart);
    }

  return <div>
    <h2 style={{marginBottom:"32px"}}>My Cart</h2>
    {cart.map((item)=>{
        return <CartItem key={item.id} {...item} changeQuantity={changeQuantity} />
    })}
    <p>-------------------------------------------------</p>
    <Total totalPrice={totalPrice}/>
        <p>-------------------------------------------------</p>

    <h6 style={{letterSpacing:"10px"}}>THANK YOU VISIT AGAIN</h6>
  </div>;
};
