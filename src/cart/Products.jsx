import React from 'react'
import './products.css'
import {Link } from 'react-router-dom';

const Products = ({CartItems,setCartItems}) => {

    let items=[{"id":1,"name":"moblie","price":30000,"qty":1},
               {"id":2,"name":"laptop","price":50000,"qty":1},
               {"id":3,"name":"ac","price":40000,"qty":1},
               {"id":4,"name":"tv","price":30000,"qty":1},
               {"id":5,"name":"watch","price":5000,"qty":1},
               {"id":6,"name":"charger","price":5000,"qty":1},
               {"id":7,"name":"bag","price":5000,"qty":1},
               {"id":8,"name":"footwear","price":5000,"qty":1},
               {"id":9,"name":"skin care","price":5000,"qty":1},
               {"id":10,"name":"food","price":5000,"qty":1}
    ]
    const addtocart=(product)=>{
      const exist=CartItems.find(i=>i.id === product.id);
      if(exist){
        setCartItems(CartItems.map(i=>i.id === product.id?{...i,qty:i.qty + 1}:i))
      }
      else{
        setCartItems([...CartItems,{...product,qty:1}])
      }
    }
  
    return (
      <div className='box'>

        <div className='navbar'>
        <h1 className='home'>HOME</h1>
        <ul>
          <li>about</li>
          <li>support</li>
          <li>contact</li>
        </ul>
      <Link to={'/cart'}>
      <span>cart({CartItems.length})</span>
      </Link> 
      </div>

      <div className='card'>
      { items.map((p)=>{
        return(
          <div className='card-body' key={p.id}>
            <h1>{p.name}</h1>
            <h4>₹ {p.price}</h4>
            <button onClick={()=>addtocart(p)}>add to cart</button>
            </div>
        )})}
      </div>
    </div>)}


export default Products
