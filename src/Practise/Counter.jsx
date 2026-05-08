import { useState } from "react";

function Counter(){
 const [count,setCount] = useState(0)

 function handleCount(){
  setCount((previouvalue)=>previouvalue+1)
 }
 return(
  <div>
    <h1>Count:{count}</h1>
    <button onClick={handleCount}>IncreaseCount</button>
  </div>
 )
}
export default Counter;