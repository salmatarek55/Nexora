
import React from 'react'
import { Navigate } from 'react-router-dom'
export default function ProtectedRoutes({children}) {
 Navigate
    if(localStorage.getItem("userToken")){
        // if there is token => go to target component
        return  <>{children}</>
    }
 else{
    // if there isnot token => go to logincomponent
    return  <Navigate to="/login"/>
 }
}
