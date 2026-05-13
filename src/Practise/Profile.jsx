import { useState } from "react"

function Profile(){
    const [profile,setProfile] = useState({
        name:"",
        age:""
    })
    function changeHandler(e){
      const{name,value}= e.target
        setProfile((previousdata)=>({...previousdata,[name]:value}))
    }
    return(
        <div>
            <h1>Profile Information</h1>
            <div>
            <label>Name</label>
            <input type="text" name="name" value={profile.name} onChange={changeHandler}/>
            </div>
            <div>
                <label>Age</label>
                <input type="number" name="age" value={profile.age} onChange={changeHandler}/>
            </div>
            <h1>Profile Data</h1>
            <h2>Name:{profile.name}</h2>
              <h2>Age:{profile.age}</h2>
        </div> 
    )
}
export default Profile;