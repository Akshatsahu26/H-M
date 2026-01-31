import React from 'react'
import { useSelector } from 'react-redux'
import { Navigate, Outlet } from 'react-router-dom'

const ProdectedRoute = () => {
   let { user } = useSelector((state) => state.auth);
   console.log("user", user);

   if(!user){
    return <Navigate to="/"/>
    }
    
  return <Outlet/>
}

export default ProdectedRoute;