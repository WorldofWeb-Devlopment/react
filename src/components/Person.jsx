function Cart() {
    const items = []
    return(
        <div>
            <h1>cart</h1>
            {items.length > 0 ? <h2>You have {items.length} items in your cart</h2>:<h2>Your Cart is Empty</h2>}
       <ul>
        <h4>Products</h4>
       {items.map(item=>(
        <li>{item}</li>
       ))}
       </ul>
     
        </div>
        
    )
}

 function app(){
    return <Cart/>
       
   
 }
 export default app;