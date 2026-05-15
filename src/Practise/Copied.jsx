import { useState } from "react";
import Popup from "./Popup";

function Copied(){
    const[input,setInput] = useState("")
    const[text,setText ] = useState(false)

    function oncopy(){
        navigator.clipboard.writeText(input).then(()=>{
            setText(true)
            setTimeout(() => {
                setText(false)
            }, 2000);
        })
    }

    return <div>
        <input type="text" value={input} name="input" placeholder="Enter text" onChange={(e)=>setInput(e.target.value)}/>
        <button onClick={oncopy}>Copy</button>
        <Popup copied={text}/>
    </div>
}
export default Copied;