import { useState } from "react"

function Shopping(){
     const[item,setItem] = useState([])
     const[name,setName] = useState("") 
     const[quantity,setQuantity] = useState("")

     function onsumbitHandler(e){
        e.preventDefault();

        if(!name || !quantity) return; 

        const newItem = {
         name,
         quantity
        }
        setItem((perviousData)=>[...perviousData,newItem])
        setName("")
        setQuantity("")
     }
    return <div>
        <h1>Shopping List</h1>
        <form onSubmit={onsumbitHandler}> 
        <input type="text" name="name" value={name} placeholder="Enter Item" onChange={(e)=>setName(e.target.value)}/>
        <input type="number" name="quantity" value={quantity} placeholder="Enter Quantity" onChange={(e)=>setQuantity(e.target.value)}/>
        <button type="submit">AddItem</button>
        </form>
        <ul>
            {item.map((items,index)=>(
               <li key={index}>
                  {items.name} - quantity :{items.quantity}
               </li>
            ))}
        </ul>
    </div>
}
export default Shopping;