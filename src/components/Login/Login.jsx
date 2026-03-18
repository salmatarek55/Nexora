import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import * as zod from "zod";
import { Link } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../../context/AuthContext";
import { Helmet } from "react-helmet";
const schema = zod.object({
  email: zod.email("invalid email").nonempty("email is required"),
  password: zod
    .string()
    .nonempty("password is required")
    .regex(
      /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/,
      "Your password must contain at least 8 characters including uppercase, lowercase, number and special character (#?!@$%^&*-)",
    ),
});

export default function Login() {
  const [loginError, setLoginError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const {userLogin ,setUserLogin}=useContext(AuthContext);
  const navigate = useNavigate();
  const form = useForm({
    values: {
      email: "",
      password: "",
    },
    mode: "onChange",
    resolver: zodResolver(schema),
  });

  const { handleSubmit, register, formState } = form;

  function handleLogin(values) {
    setIsLoading(true);
    //call Api

    axios
      .post("https://route-posts.routemisr.com/users/signin", values)
      .then((res) => {
        console.log(res.data.message);
        if (res.data.message === "signed in successfully"){
           localStorage.setItem("userToken",res.data.data.token);
           setUserLogin(res.data.data.token)
           setIsLoading(false);
          //go to home
          navigate("/home");
          toast.success("Login Successfully👍" ,{
            closeOnClick:true,
            autoClose:3000,
          })
      }
      })
      .catch((err) => {
        console.log(err.response.data.message);
        setLoginError(err.response.data.message);
        setIsLoading(false);
      });
  }

  return (
    
    <>
    <Helmet >
      <title>Login</title>
    </Helmet>
        {/* ////////////////// */}
      <div  className="w-full  sm:w-[75%] md:w-[55%] lg:w-[45%] mx-auto my-6 sm:my-10 bg-[#3E295B]/95 border border-white/10 backdrop-blur-xl rounded-2xl sm:rounded-3xl px-5 sm:px-8 py-8"
      style={{ boxShadow: "0 8px 48px rgba(139,92,246,0.25), inset 0 1px 0 rgba(255,255,255,0.1)" }}>
        <div className="text-center ">
          <h1 className="font-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-violet-300 mb-6">Login Now</h1>
          {loginError && (
            <p className="bg-red-500/20 border border-red-500/30 mx-auto rounded-xl text-red-300 p-2 m-5 font-bold text-sm">
              {loginError}
            </p>
          )}
          <form
            className="w-full mx-auto mt-6 sm:mt-11"
            onSubmit={handleSubmit(handleLogin)}
          >
<div className="w-full mb-6 sm:mb-8">
  <label htmlFor="email" className="text-start block text-violet-300 text-lg mb-2">
    Enter your email:
  </label>
  <input
    type="email"
    id="email"
    {...register("email")}
    className="block w-full px-4 py-4 sm:py-5 text-base sm:text-lg text-white
    bg-white/5 border border-white/20 rounded-2xl
    appearance-none focus:outline-none focus:ring-2 focus:ring-violet-400/50 focus:border-violet-400/50"
    placeholder=" "
  />
  {formState.errors.email && (
    <p className="text-red-300 text-xs sm:text-sm p-1 mx-auto w-[80%] rounded-xl bg-red-500/10 mt-2 font-bold">
      {formState.errors.email.message}
    </p>
  )}
</div>
            {/* //////////////////////////////////////// */}
<div className="w-full mb-6 sm:mb-8">
  <label htmlFor="password" className="text-start block text-violet-300 text-lg mb-2">
    Enter your password:
  </label>
  <input
    {...register("password")}
    
    type="password"
    id="password"
    className="block w-full px-4 py-4 sm:py-5 text-base sm:text-lg text-white
    bg-white/5 border border-white/20 rounded-2xl
    appearance-none focus:outline-none focus:ring-2 focus:ring-violet-400/50 focus:border-violet-400/50"
    placeholder=" "
  />
  {formState.errors.password && (
    <p className="text-red-300 text-xs sm:text-sm p-1 mx-auto w-[80%] rounded-xl bg-red-500/10 mt-2 font-bold">
      {formState.errors.password.message}
    </p>
  )}
</div>
            {/* /////////////////////////////////////////////// */}
            <button
              disabled={isLoading}
              type="submit"
              className="disabled:from-slate-500 disabled:via-slate-500 disabled:to-slate-500 disabled:text-slate-200 text-[#473362] text-[19px]  bg-gradient-to-r from-[#ae9cf1] via-[#C4B4FF] to-[#ae9cf1] w-full cursor-pointer 
            border border-violet-400/30 hover:from-violet-800 hover:to-violet-700 transform 
            hover:-translate-y-0.5 transition-all duration-300 focus:ring-4 focus:ring-violet-400/30
            shadow-xs font-medium leading-5 rounded-full text-sm px-4 py-2.5 
            focus:outline-none hover:shadow-xl  active:translate-y-0"
          >
              {isLoading ? "Loading..." : "Login"}
            </button>

            {/* ////////////////////////////////////////////////// */}
          </form>
        <div className="text-center text-white/40 text-sm mt-6">
          <p>Don't have an account?</p>
          <Link to="/register" className="text-violet-400 font-semibold hover:text-violet-200 transition-colors">
            Register
          </Link>
        </div>
        </div>
      </div>
    </>
  );
}
