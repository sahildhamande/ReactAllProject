import { useState } from 'react'
import './App.css'
import UserContextProvider from './Context/UserContextProvider'

function App() {
  const [count, setCount] = useState(0)

  return (
    <UserContextProvider>
      <h1>React</h1>
      <Login/>
      <Profile/>
    </UserContextProvider>
  )
}

export default App
