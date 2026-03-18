import React from 'react'
import { useQuery } from '@tanstack/react-query';
import  axios  from 'axios';

export default function useProfileData() {

function getMyProfile(){
  return axios.get(`https://route-posts.routemisr.com/users/profile-data` ,{
        headers:{
           Authorization:`Bearer ${localStorage.getItem("userToken")}`,
}
  })
 }


  return (
    useQuery({
   queryKey: ["getMyProfile"],
   queryFn: getMyProfile
 })
  )
}
