import React from 'react'
import './cart.css'
import { Link } from 'react-router-dom';
const Cart = ({items=[],setItems}) => {

  function removeCart(p){
    const rem=items.map(m=>m.id === p.id?{...m, qty: m.qty - 1}:m).filter(item=>item.qty > 0);
    setItems(rem);
  }

  function addCart(p){
    const add=items.map(m=>m.id === p.id?{...m, qty: m.qty + 1}:m);
    setItems(add);
  }
  const grandTotal=items.reduce((sum,product)=>sum + product.price * product.qty,0)

  return (
     <>
     <Link to='/' className='home-link'>
     <h1>HOME</h1>
     </Link>
    <div className='cart'>
      
      {items.length===0?(<h1 style={{textAlign:"center",paddingRight:"50px",margin:"5px 200px",backgroundColor:"white"}}>cart is empty</h1>):(   
       items.map((p,i)=>{
        return(
        <>
        <div className='cart-card' key={p.id}> 
        <div className='card-1'>
        <h2>{p.name}</h2>
        </div>

        <div className='card-2'>
        <button onClick={()=>{removeCart(p)}}>-</button>
        </div>
        <h2>{p.qty}</h2>
        <div>
        <button onClick={()=>{addCart(p)}}>+</button>
        </div>
        <h3>Price: ${p.price*p.qty}</h3>
        </div>
        </>
        )}
       ))}
    </div>
<h1 className="total">Total: ₹ {grandTotal}</h1>
      </>
  )
}

export default Cart;
