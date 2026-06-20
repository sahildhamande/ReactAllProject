import { useState,useEffect } from 'react'

import './App.css'
import { ThemeProvider } from './Contexts/theme'
import ThemeBtn from './Component/ThemeBtn'
import Card from './Component/Card'
function App() {
  const [count, setCount] = useState(0)
  const [themeMode, setTheme]=useState("light");
  const lightTheme=() =>{
       setTheme=("light");
  }
  const darkTheme=() =>{
    setTheme=("dark");
  }
//actual change in theme
  useEffect(() => {
    document.querySelector('html').classList.remove("light", "dark")
    document.querySelector('html').classList.add(themeMode)
  }, [themeMode])
  return (
        
        <ThemeProvider value={{themeMode,darkTheme,lightTheme}}>
      <div className="flex flex-wrap min-h-screen items-center">
          <div className="w-full">
              <div className="w-full max-w-sm mx-auto flex justify-end mb-4">
                  <ThemeBtn />
              </div>

              <div className="w-full max-w-sm mx-auto">
                  <Card />
              </div>
          </div>
      </div>
    </ThemeProvider>
  )
}

export default App
