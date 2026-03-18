import { useEffect, useState } from "react";
import { createContext } from "react";

export const AuthContext= createContext();

export function AuthContextProvider({children}){

    const [userLogin, setUserLogin] = useState(function (){ return localStorage.getItem("userToken")});
    
    // useEffect( ()=>{
    //    if(localStorage.getItem("userToken")){
    //     setUserLogin(localStorage.getItem("userToken"))
    //    }
    // },[] )
return <>
 <AuthContext.Provider value={ {userLogin ,setUserLogin }}>
   {children}
 </AuthContext.Provider>
</>
}