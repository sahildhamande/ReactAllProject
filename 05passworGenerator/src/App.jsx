import { useState, useCallback ,useEffect,useRef} from 'react'

import './App.css'

function App() {
  const [length, setLength] = useState(8)
  const [numberAllowed, setNumber] = useState(false)
  const [characterAllowed, setCharacter] =useState(false)
  const [password, setPassword] = useState("")
  //use useRef hook
  const passRef=useRef(null)

  const passGenerate=useCallback(()=>{
    let pass="";
    let str="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
    if(numberAllowed) str += "0123456789";
    if(characterAllowed) str += "!@#$%^&*()";
    
    for (let i = 1; i < length; i++) {
      let char = Math.floor(Math.random()*str.length+1)
      pass+=str.charAt(char)
    }

    setPassword(pass)
  },[length,characterAllowed,numberAllowed,setPassword])
useEffect(()=>{
  passGenerate()
},[length,numberAllowed,characterAllowed,passGenerate])

const CoppyPassOnClipBord= useCallback(()=>{
  window.navigator.clipboard.writeText(password)
},[password])

  return (
    
      <div className="w-full max-w-md mx-auto shadow-md 
rounded-lg px-4 py-3 my-8 bg-gray-800 text-orange-500">

    <h1 className="text-white text-center my-3">
        Password generator
    </h1>

    <div className="flex shadow rounded-lg overflow-hidden mb-4">

        <input
            type="text"
            value={password}
            className="outline-none w-full py-1 px-3"
            placeholder="Password"
            readOnly
            ref={passRef}
       />
       <button
       onClick={CoppyPassOnClipBord}
        className='outline-none bg-blue-700 text-white'>Copy</button>

    </div>
    <div className='flex text-sm gap-x-2'>

                <div className='flex items-center gap-x-1'>

                <input

                 type="range"

                    min={6}

                    max={100}

                   value={length}

                       className='cursor-pointer'

                        onChange={(e) => {setLength(e.target.value)}}
                        />
                        <label>Lenght:{length}</label>

                

                 </div>
                 <div className="flex items-center gap-x-1">

                   <input

                  type="checkbox"

                defaultChecked={numberAllowed}

                id="numberInput"

            onChange={() => {

                setNumber ((prev) => !prev);
                     }}

                />
                   <label htmlFor="">Number</label>
            </div> 
            
            <div className="flex items-center gap-x-1">

<input

type="checkbox"

defaultChecked={characterAllowed}

id="numberInput"

onChange={() => {

setCharacter ((prev) => !prev);
  }}

/>
<label htmlFor="">Character</label>
</div> 

</div>

</div>
    
  )
}

export default App
