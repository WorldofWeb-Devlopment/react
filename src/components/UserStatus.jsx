function UserStatus(props){



    if(props.loggedIn && props.IsAdmin ){
        return <h1>Welcome Admin</h1>
    }
    else{
        return <h1>Welcome User</h1>
    }
    
// const loggedIn = true ;
// const IsAdmin = true ; 
    // return (
    //     <div>
    //          {loggedIn&&IsAdmin ? <h1>Welcome Admin</h1> : <h1>Welcome User</h1>} 
       
    //     </div>
    // )
}
export default UserStatus;