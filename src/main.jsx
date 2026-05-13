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


createRoot(document.getElementById('root')).render(
  <StrictMode>
  {/* <User/> */}
  {/* <App/> */}
  {/* <Count/> */}
  <Counter/>
  <ToDo/>
  <Profile/>
  <Shopping/>
  </StrictMode>
)
