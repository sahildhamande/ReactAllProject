import React, { useEffect, useState } from 'react'
import { useLoaderData } from 'react-router-dom'

export default function Git(){
  const [data,setData]=useState({})  
useEffect(()=>{
fetch('https://api.github.com/users/hiteshchoudhary')
.then(res=> res.json())
.then(data=>{
    console.log(data)
    setData(data)
})
},[])
return(
    <div className='text-center m-4 bg-gray-600 text-white p-4'>Github Follower:{data.followers}</div>
)
}

//Loader
//export const githubInfoLoader = async () => {
 //   const response = await fetch('https://api.github.com/users/hiteshchoudhary')
  //  return response.json()
//}
