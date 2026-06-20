import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import App from './App.jsx'
import Chai from './chai.jsx'

function MyApp(){
    return(
        <h1>my app !
        </h1>
    )
}

const anotherElement=(
    <a href="https://google.com" target= '_blank'>visit google</a>
)
//
const reactElement=React.createElement(
    'a',
    {href: 'https://google.com' },
    'visit google Pl'
)
createRoot(document.getElementById('root')).render(
<>
< App />
</>     
)
