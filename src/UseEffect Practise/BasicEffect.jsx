import React, { useEffect, useState } from 'react'

export const BasicEffect = () => {
    
     const[count,setCount] = useState(0) 
     useEffect(()=>{
       document.title = `count:${count}`
     },[count])     
  return (
    <div>
        <h1>Count:{count}</h1>
        <button onClick={()=>setCount(count+1)}>Increment</button>
    </div>
  )
}
