import React from 'react'
import { Navigate } from 'react-router-dom'

export default function AuthProtectedRoutes({children}) {
  if(localStorage.getItem("userToken")){
    // if there is a token => go to home ( not login / register)
     return <Navigate to="/home"/>
  }
  else{
    // if there isnot token => go to login / register
       return <>{children}</>
  }
}
