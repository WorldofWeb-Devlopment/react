import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import UserList from './components/UserList'
import User from './components/Person'

import App from './components/App'
import Count from './components/Count'
import Example from './components/Example'
import Counter from './Practise/Counter'
import ToDo from './Practise/ToDo'
import Profile from './Practise/profile'
import Shopping from './Practise/Shopping'
import Copied from './Practise/Copied'
import { Switcher } from './Practise/Switcher'
import { Rest } from './components/Effect'
import { BasicEffect } from './UseEffect Practise/BasicEffect'
import { FetchDataEffect } from './UseEffect Practise/FetchDataEffect'
import { ComponetA } from './UseEffect Practise/ComponetA'
import { UserContext, UserProvider } from './UseEffect Practise/UserContext'
import { UserProfile } from './UseEffect Practise/UserProfile'
import { UpdateUser } from './UseEffect Practise/UpdateUser'



createRoot(document.getElementById('root')).render(
  <StrictMode>
  {/* <User/> */}
  {/* <App/> */}
  {/* <Count/> */}
  {/* <Counter/>
  <ToDo/>
  <Profile/>
  <Shopping/> */}
  {/* <Copied/>
  <Switcher/>
 <Rest/> */}
 {/* <BasicEffect/>
 <FetchDataEffect/> */}
 <UserProvider>
 <UserProfile/>
 <UpdateUser/>
 </UserProvider>
 
  </StrictMode>
)
