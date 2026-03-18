import axios from 'axios'
import React from 'react'
import { useParams } from 'react-router-dom'
import {  useQuery } from '@tanstack/react-query';

import LoadingSpinner from './../LoadingSpinner/LoadingSpinner';
import PostCard from './../PostCard/PostCard';
import { Helmet } from 'react-helmet';


export default function PostDetails() {
   const params= useParams();
   const {id} =params;
    // get post
    function getPostById(){
       return axios.get(`https://route-posts.routemisr.com/posts/${id}`,{
            headers:{
                AUTHORIZATION :`Bearer ${localStorage.getItem("userToken")}`
            }
        })
    }

    const res = useQuery({
        queryKey:["getPostById" , id],
        queryFn:getPostById,
        retry:3,
        retryDelay:1000,
    });

    const {isError , data , isLoading , error} = res;
//    console.log(data?.data.data.post);
    if(isLoading){
        return <LoadingSpinner/>
    }
    
    if(isError){
        return <h1 className='text-red-500  text-bold min-h-screen flex items-center justify-center'>{error.message}.Please Try Again</h1>
    }
  return (
       <>
       <Helmet>
        <title>Post Details</title>
       </Helmet>
       <PostCard PostDetails={data?.data.data.post} isPostDetailsPage={true}/>
       </>
     
  )
}
