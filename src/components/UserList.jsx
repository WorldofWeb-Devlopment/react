function UserList(){
    const users = [
        {id:1,name:"Alice",age:25},
        {id:2,name:"Bob",age:30},
        {id:3,name:"Charlie",age:22},
    ]
    return(
  <main>
    {users.map(({id,name,age})=>(
        <ul key={id}>
            <li>Id:{id}</li>
            <li>Name:{name}</li>
            <li>Age:{age}</li>
        </ul>
    ))}
  </main>
    )
}
export default UserList;