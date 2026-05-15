import React, { useState } from 'react'

export const Switcher = () => {
    const[sw,setSw] = useState(false)
  return (
    <div>
        {sw?<span >Light</span>:<span>Dark</span>}
        <button onClick={()=>setSw(sw=>!sw)}>Switch</button>
    </div>
  )
}
