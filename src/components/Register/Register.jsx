import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import * as zod from "zod";
import { Link } from "react-router-dom";
import { Helmet } from 'react-helmet';
import { toast } from "react-toastify";

const schema = zod
  .object({
    name: zod
      .string()
      .nonempty("name is required")
      .min(3, "min length is 3 characters")
      .max(10, "max length is 10 characters"),
    username: zod
      .string()
      .nonempty("Username is required")
      .min(3, "min length is 3 characters")
      .max(8, "max length is 8 characters")
      .regex(
        /^(?=.*[0-9-_])[A-Z](?![_-])(?!.*[_-]{2})[a-z0-9_-]*[a-z0-9]$/,
        "Must start with a capital letter and contain at least one number, dash or underscore",
      ),
    email: zod
      .email("Please enter a valid email address, e.g. example@mail.com")
      .nonempty("email is required"),
    password: zod
      .string()
      .nonempty("password is required")
      .regex(
        /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/,
        "Your password must contain at least 8 characters including uppercase, lowercase, number and special character (#?!@$%^&*-)",
      ),
    rePassword: zod.string().nonempty("rePassword is required"),
    // ده فى حالة ان ال user  كان باعت التاريخ فى صورة  date  مش string
    //   dateOfBirth:zod.coerce.date().refine((dateValue)=>{
    //     const userDate= dateValue.getFullYear();
    //     const currentDate= new Date().getFullYear();
    //     //  السطر ده هو هو نفس فكرة ال if
    //     return  currentDate - userDate >= 10;
    //     // if(currentDate - userDate >= 10){
    //     //   return true;
    //     // }
    //     // else{
    //     //   return false;
    //     // }
    //   },"invalid date",
    // )
    dateOfBirth: zod.string().refine((date) => {
      const userDate = new Date(date).getFullYear();
      const currentDate = new Date().getFullYear();
      return currentDate - userDate >= 16;
    }, " Should be greater than 16 Years!!"),
    // فى حالة ان ال user  باعت ال date  فى صورة string
    gender: zod.enum(["male", "female"]),
  })
  .refine(
    (object) => {
      return object.password === object.rePassword;
    },
    {
      error: "password & confirmation password mot matched!!",
      path: ["rePassword"],
    },
  );

export default function Register() {
  const navigate = useNavigate();
  const [apiError, setApiError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const form = useForm({
    values: {
      name: "",
      username: "",
      email: "",
      dateOfBirth: "",
      gender: "",
      password: "",
      rePassword: "",
    },
    resolver: zodResolver(schema),
    mode: "onChange",
  });

  const { register, handleSubmit, formState } = form;

  function handleRegister(dataObject) {
    setIsLoading(true);
    console.log(dataObject);
    //  call API

    axios
      .post("https://route-posts.routemisr.com/users/signup", dataObject)
      .then((res) => {
        console.log(res.data.message);
        setIsLoading(false);
        if (res.data.message === "account created") {
          // go login if success
          navigate("/login");
          toast.success("Account Created Successfully👍" ,{
            closeOnClick:true,
            autoClose:3000,
          })
        }
      })
      .catch((err) => {
        console.log(err.response.data.message);
        setApiError(err.response.data.message);
        setIsLoading(false);
      });
  }
  return (
     <>
       <Helmet>
        <title>Register</title>
       </Helmet>
       {/* //////////////////////////// */}
        <div
      className="w-full sm:w-[75%] md:w-[55%] lg:w-[45%] mx-auto sm:my-10 bg-[#3E295B]/95 border border-white/10 backdrop-blur-xl sm:rounded-3xl px-5 sm:px-8 py-8 min-h-screen sm:min-h-fit"
      style={{
        boxShadow:
          "0 8px 48px rgba(139,92,246,0.25), inset 0 1px 0 rgba(255,255,255,0.1)",
      }}
    >
      <div className="text-center">
        <h1 className="font-bold text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-violet-300 mb-6">
          Register Now
        </h1>

        {apiError && apiError!=="user already exists." &&(
          <p className="bg-red-500/20 border border-red-500/30 mx-auto rounded-xl text-red-300 p-2 m-5 font-bold text-sm">
            {apiError}
          </p>
        )}
        <form
          className="w-full mx-auto mt-6 sm:mt-11"
          onSubmit={handleSubmit(handleRegister)}
        >
          <div className="relative z-0 w-full mb-8 group ">
            <input
              type="text"
              {...register("name")}
              id="name"
              className="block w-full px-4 py-5 text-lg text-white
bg-white/5 border-2 border-white/10 rounded-2xl
appearance-none focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-violet-500
peer"
              placeholder=" "
            />
            <label
              htmlFor="name"
              className="
        absolute text-violet-300 text-lg text-body
        start-[7px] top-0
        duration-300 transform 
        -translate-y-6 scale-90 -z-10 origin-[0]
        peer-placeholder-shown:translate-y-2 peer-placeholder-shown:scale-100
        peer-focus:start-0 peer-focus:text-fg-brand
        peer-focus:-translate-y-8 peer-focus:scale-90 
        rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto
      "
            >
              Enter your name:
            </label>
            {formState.errors.name && formState.touchedFields.name && (
              <p className="text-red-300 text-xs p-1 rounded-sm bg-red-500/10 m-2 font-bold">
                {formState.errors.name.message}
              </p>
            )}
          </div>

          {/* ////////// */}
          <div className="relative z-0 w-full mb-8 group">
            <input
              type="text"
              {...register("username")}
              id="username"
              className="block w-full px-4 py-5 text-lg text-white
bg-white/5 border-2 border-white/10 rounded-2xl
appearance-none focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-violet-500
peer"
              placeholder=" "
            />
            <label
              htmlFor="username"
              className="
        absolute text-violet-300 text-lg  text-body
        start-[7px] top-0
        duration-300 transform 
        -translate-y-6 scale-90 -z-10 origin-[0]
        peer-placeholder-shown:translate-y-2 peer-placeholder-shown:scale-100
        peer-focus:start-0 peer-focus:text-fg-brand
        peer-focus:-translate-y-8 peer-focus:scale-90 
        rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto
      "
            >
              Enter your userName:
            </label>
            {formState.errors.username && formState.touchedFields.username && (
              <p className="text-red-300 text-xs sm:text-sm p-1 mx-auto w-[80%] rounded-xl bg-red-500/5 mt-2 font-bold">
                {formState.errors.username.message}
              </p>
            )}
          </div>

          {/* ////////// */}
          <div className="relative z-0 w-full mb-8 group">
            <input
              type="email"
              {...register("email")}
              id="email"
              className="block w-full px-4 py-5 text-lg text-white
bg-white/5 border-2 border-white/10 rounded-2xl
appearance-none focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-violet-500
peer"
              placeholder=" "
            />
            <label
              htmlFor="email"
              className="
        absolute text-violet-300 text-lg  text-body
        start-[7px] top-0
        duration-300 transform 
        -translate-y-6 scale-90 -z-10 origin-[0]
        peer-placeholder-shown:translate-y-2 peer-placeholder-shown:scale-100
        peer-focus:start-0 peer-focus:text-fg-brand
        peer-focus:-translate-y-8 peer-focus:scale-90 
        rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto
      "
            >
              Enter your email:
            </label>
            {formState.errors.email && formState.touchedFields.email && (
              <p className="text-red-300 text-xs sm:text-sm p-1 mx-auto w-[80%] rounded-xl bg-red-500/5 mt-2 font-bold">
                {formState.errors.email.message}
              </p>
            )}
          </div>
          {/* ////////// */}
          <div className="relative z-0 w-full mb-8 group">
            <input
              type="password"
              {...register("password")}
              id="password"
              className="block w-full px-4 py-5 text-lg text-white
bg-white/5 border-2 border-white/10 rounded-2xl
appearance-none focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-violet-500
peer"
              placeholder=" "
            />
            <label
              htmlFor="password"
              className="
        absolute text-violet-300 text-lg text-body
        start-[7px] top-0
        duration-300 transform 
        -translate-y-6 scale-90 -z-10 origin-[0]
        peer-placeholder-shown:translate-y-2 peer-placeholder-shown:scale-100
        peer-focus:start-0 peer-focus:text-fg-brand
        peer-focus:-translate-y-8 peer-focus:scale-90 
        rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto
      "
            >
              Enter your password:
            </label>
            {formState.errors.password && formState.touchedFields.password && (
              <p className="text-red-300 text-xs sm:text-sm p-1 mx-auto w-[80%] rounded-xl bg-red-500/5 mt-2 font-bold">
                {formState.errors.password.message}
              </p>
            )}
          </div>
          {/* ////////// */}
          <div className="relative z-0 w-full mb-8 group">
            <input
              type="Password"
              {...register("rePassword")}
              id="rePassword"
              className="block w-full px-4 py-5 text-lg text-white
bg-white/5 border-2 border-white/10 rounded-2xl
appearance-none focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-violet-500
peer"
              placeholder=" "
            />
            <label
              htmlFor="rePassword"
              className="
        absolute text-violet-300 text-lg text-body
        start-[7px] top-0
        duration-300 transform 
        -translate-y-6 scale-90 -z-10 origin-[0]
        peer-placeholder-shown:translate-y-2 peer-placeholder-shown:scale-100
        peer-focus:start-0 peer-focus:text-fg-brand
        peer-focus:-translate-y-8 peer-focus:scale-90 
        rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto
      "
            >
              Confirm your Password:
            </label>
            {formState.errors.rePassword &&
              formState.touchedFields.rePassword &&
              formState.touchedFields.rePassword && (
                <p className="text-red-300 text-xs sm:text-sm p-1 mx-auto w-[80%] rounded-xl bg-red-500/5 mt-2 font-bold">
                  {formState.errors.rePassword.message}
                </p>
              )}
          </div>
          {/* ////////// */}
          <div className="relative z-0 w-full mb-8 group">
            <input
              type="date"
              {...register("dateOfBirth")}
              id="date"
              className="block w-full px-4 py-5 text-lg text-white
bg-white/5 border-2 border-white/10 rounded-2xl
appearance-none focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-violet-500
peer"
              placeholder=" "
            />
            <label
              htmlFor="date"
              className="
        absolute text-violet-300 text-lg text-body
        start-[7px] -top-1
        duration-300 transform 
        -translate-y-6 scale-90 -z-10 origin-[0]
        peer-placeholder-shown:translate-y-2 peer-placeholder-shown:scale-100
        peer-focus:start-0 peer-focus:text-fg-brand
        peer-focus:-translate-y-8 peer-focus:scale-90 
        rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto
      "
            >
              Enter your Birthday:
            </label>
            {formState.errors.dateOfBirth &&
              formState.touchedFields.dateOfBirth && (
                <p className="text-red-300 text-xs sm:text-sm p-1 mx-auto w-[80%] rounded-xl bg-red-500/5 mt-2 font-bold">
                  {formState.errors.dateOfBirth.message}
                </p>
              )}
          </div>
          {/* ///////////////// */}

          <div className="text-start  ms-4 ">
            <h3 className="text-bold mb-2 text-[20px] text-violet-300">
              Choose your gender:
            </h3>
            <div className="flex items-center mb-4">
              <input
                id="male"
                type="radio"
                {...register("gender")}
                value="male"
                className="w-4 h-4 text-violet-500 border-default-medium bg-teal-secondary-medium rounded-full checked:border-brand focus:ring-2 focus:outline-none focus:ring-brand-subtle border border-default appearance-none"
              />
              <label
                htmlFor="male"
                className="select-none ms-2 text-lg font-medium text-violet-300/70"
              >
                Male
              </label>
            </div>

            <div className="flex items-center mb-4">
              <input
                id="female"
                type="radio"
                {...register("gender")}
                value="female"
                className="w-4 h-4 text-violet-500 border-default-medium bg-teal-secondary-medium rounded-full checked:border-brand focus:ring-2 focus:outline-none focus:ring-brand-subtle border border-default appearance-none"
              />
              <label
                htmlFor="female"
                className="select-none ms-2 text-lg font-medium text-violet-300/70"
              >
                Female
              </label>
            </div>

            {formState.errors.gender && formState.touchedFields.gender && (
              <p className="text-red-300 text-xs sm:text-sm p-1 mx-auto w-[80%] rounded-xl bg-red-500/5 mt-2 font-bold">
                {formState.errors.gender.message}
              </p>
            )}
          </div>
          {/* /////////////////////// */}

          <button
            type="submit"
            disabled={isLoading}
            className="disabled:from-slate-500 disabled:via-slate-500 disabled:to-slate-500 disabled:text-slate-200 text-[#473362] text-[19px]  bg-gradient-to-r from-[#ae9cf1] via-[#C4B4FF] to-[#ae9cf1] w-full cursor-pointer 
            border border-violet-400/30 hover:from-violet-800 hover:to-violet-700 transform 
            hover:-translate-y-0.5 transition-all duration-300 focus:ring-4 focus:ring-violet-400/30
            shadow-xs font-medium leading-5 rounded-full text-sm px-4 py-2.5 
            focus:outline-none hover:shadow-xl active:translate-y-0"
          >
            {isLoading ? "Loading..." : "Register"}
          </button>
          {/* //////////////////////////////////// */}
          {apiError === "user already exists." && (
  <div>
    <p className="text-red-200 font-bold mt-3">
      User already exists. Try <Link
        className="text-violet-400 font-semibold hover:text-violet-200 transition-colors"
        to="/login"
      >
        Login Now
      </Link>
    </p>
  </div>
          )}


        </form>
      </div>
    </div>
     </>
  )
}
