import React, { useState } from 'react'
import { useEffect } from 'react'

export const FetchDataEffect = () => {
    
    const[data,setData] = useState([])

    useEffect(()=>{
            async function GetData(){
              const response =  await fetch("https://jsonplaceholder.typicode.com/posts")
              const result = await response.json()
            //   const filterData = result.filter((item)=>item.id===2)
              setData(result)
        }

            GetData();
    },[])
  return (
    <div>
        {/* <ul>
            <h1>First Title</h1>
            {data.map((data)=>(
                <li>{data.title}</li>
            ))}
        </ul> */}
        <h1>First Post</h1>
        {data.length>0?<h2>{data[0].title}</h2>:<h2>Loding...</h2>}
    </div>
  )
}
