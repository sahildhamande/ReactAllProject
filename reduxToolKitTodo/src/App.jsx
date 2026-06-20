import { useState } from 'react'

import './App.css'
import AddTodo from "./Components/AddTodo.jsx";
import Todos from './Components/Todos';

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <h2 className='text-center bg-gray-500'>Todo React i was dispointed</h2>
     <AddTodo/>
     <Todos/>
    </>
  )
}

export default App
