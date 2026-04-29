import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import UserList from './components/UserList'
import User from './components/Person'

import App from './components/App'


createRoot(document.getElementById('root')).render(
  <StrictMode>
  <User/>
  <App/>
  </StrictMode>
)
