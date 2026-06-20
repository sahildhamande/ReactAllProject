import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {RouterProvider,createBrowserRouter} from 'react-router-dom';
import Layout from './Layout.jsx';
import Home from './component/Home/Home'
import About from './component/About/About'
import Contact from './component/Contact/Contact';
import Git from './component/Git/Git.jsx';
import { useLoaderData } from 'react-router-dom';
import { Children } from 'react';

const router= createBrowserRouter([
  {
    path:'/',
    element: <Layout/>,
    children: [
      {path:"",
       element: <Home/>
      },
      {
        path:"about",
       element: <About/>
      },
      {
        path:"contact",
       element: <Contact/>
      },
      {
        path:"github",
       element: <Git/>
      },
     
      
       
    ]

    
  }
]) 
createRoot(document.getElementById('root')).render(
  <StrictMode>
    
    <RouterProvider router={router}/>
  </StrictMode>,
)
