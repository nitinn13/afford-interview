"use client"

import { Button } from "@mui/material";
import { useEffect, useState } from "react";

export default function Home() {

  const data = [
    {
      id: 1,
      name: "Premium Wireless Headphones",
      description: "Noise-cancelling headphones with premium sound quality",
      price: 5000,
      image:
        "https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      inventory: 5,
      color: "Black",
      cart : 1
    },
    {
      id: 2,
      name: "Smart Fitness Tracker",
      description: "Track your fitness goals with this advanced tracker",
      price: 5999.99,
      image:
        "https://images.pexels.com/photos/4397841/pexels-photo-4397841.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      inventory: 8,
      color: "Navy Blue",
      cart : 1
    },
    {
      id: 3,
      name: "Portable Bluetooth Speaker",
      description: "High-quality portable speaker with 20 hours of battery life",
      price: 3200.5,
      image:
        "https://images.pexels.com/photos/1279107/pexels-photo-1279107.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      inventory: 12,
      color: "Gray",
      cart : 1
    },
    {
      id: 4,
      name: "Ultralight Laptop",
      description: "Powerful and lightweight laptop for professionals",
      price: 59999.99,
      image:
        "https://images.pexels.com/photos/18105/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      inventory: 3,
      color: "Silver",
      cart : 1
    },
  ]
  const [items, setItems] = useState([]);
  const [itemCount, setitemCount] = useState(0);
  const [peritemCount, setperitemCount] = useState(0);
  const [orderAmount, setOrderAmount] = useState(0);
  const [flip, stFlip] = useState(0);
  const tax = orderAmount * 0.3;
  const totalAmount = orderAmount + tax;
  useEffect(() => {
    const calculateTotal = () => {
      {
        data.map(i => {
          setOrderAmount(prev => prev + i.price)
        })
      }
    }
    const itemcountcal = () =>{
      {
        data.map(i => {
          setitemCount(prev => prev + 1)
        })
      }
    }
    calculateTotal()
    itemcountcal()
  }, [])
  return (
    <div className="b-3 b-white w-40vw">
      <div className="border-1 border-white">
        <h1>Your Shopping cart</h1>
        <p>{itemCount} items in your cart</p>
      </div>

      <div>
        {data.map(i =>
          <div key={i.id} className="b-1 p-10">
            <div>${i.id}</div>
            <div>${i.name}</div>
            <div>${i.description}</div>
            <div>${i.price}</div>
            {/* <div>${i.image}</div> */}
            {/* <image src="i.image" */}
            <div>${i.inventory}</div>
            <div>${i.color}</div>
            <Button variant="contained" onClick={e => {
              setOrderAmount(prev => prev + i.price )
              i.cart = i.cart +1;
            

              // setperitemCount(prev => prev +1)
            }}>Add more </Button>
            <Button variant="contained" onClick={e =>{
              setOrderAmount(prev => prev - i.price)
              i.cart = i.cart +1;
              // setperitemCount(prev => prev -1)
            }}>Remove one </Button>
            <div>currently added {i.cart}</div>
            

          </div>
        )}
      </div>

      <div className="p-10 m-10 b-3 b-white">
        Order Summary
        <div>
          <div>items: {itemCount}</div>
          <div>{orderAmount}</div>
        </div>
        <div>
          <div>Shopping & Handling</div>
          <div>FREE</div>
        </div>
        <div>
          <div>Estimated Tax : </div>
          <div>{tax}</div>
        </div>
        <div>
          <div>Order Total : </div>
          <div>{totalAmount}</div>
        </div>



        <Button variant="outlined">Proceed to checkout</Button>


      </div>
    </div>
  );
}