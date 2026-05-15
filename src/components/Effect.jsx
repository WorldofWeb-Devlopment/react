  import { useState,useEffect } from 'react'
 
 export const Rest = () => {

    const[data,setData] = useState([])

    useEffect(()=>{
      async function getData() {
        const res = await fetch("https://jsonplaceholder.typicode.com/posts")
        const del =  await res.json()
       if(del && del.length) setData(del)
      }
    getData();
    },[])
   return (
     <div>
        <ul>
            {data.map((data)=>(
                <section key={data.id}>
                    <li>id:{data.id}</li>
                    <li>Title:{data.title}</li>
                    <li>Body:{data.body}</li>
                    

                </section>
            ))}
        </ul>
     </div>
   )
 }