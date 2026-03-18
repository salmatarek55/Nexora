import axios from "axios";
import React, { useEffect, useState } from "react";
import PostCard from "../PostCard/PostCard";
import LoadingSpinner from './../LoadingSpinner/LoadingSpinner';
import { useQuery } from "@tanstack/react-query";
import PostCreation from './../PostCreation/PostCreation';
import { Helmet } from "react-helmet";

export default function Home() {

  // get all posts
  function getAllPosts() {
   return axios
      .get("https://route-posts.routemisr.com/posts", {
        params : { sort:"-createdAt"},
        headers: {
          Authorization: `Bearer ${localStorage.getItem("userToken")}`,
        },
      })
  }
const res = useQuery({
  queryKey :[ "getAllPosts"],
  queryFn :getAllPosts,
})

const {data,isError , isLoading , error,id} =res

// console.log(data?.data.data.posts);
          // //////////////////////
  
   if(isLoading==true){
        return <LoadingSpinner />
   }      
              ////////////////
   if(isError)  {
        return  <div className="text-red-500  text-bold min-h-screen flex items-center justify-center">
                  <h1 >{error.message} . Please Try Again</h1>
          </div>
   }         
   
  return (
    <>
      <Helmet>
        <title>Home</title>
      </Helmet>
        {/* //////////////// */}
   <PostCreation />
    {data?.data.data.posts.map((post)=><PostCard key={post.id} PostDetails={post} ></PostCard>

    )}
      
    </>
  );
}
