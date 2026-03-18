import axios from 'axios';
import React from 'react'
import { useForm } from 'react-hook-form';
import { FaShare } from "react-icons/fa6";
import { FaImage } from "react-icons/fa";
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { LuLoaderCircle } from "react-icons/lu";
import { Avatar } from '@heroui/react';
import { toast } from 'react-toastify';
import useProfileData from './../../hooks/useProfileData/useProfileData';

const PLACEHOLDER_IMAGE = "https://avatars.githubusercontent.com/u/86160567?s=200&v=4";

export default function CommentCreation({postId , querykey }) {
   const {data:logeduser}= useProfileData();

     
  const form = useForm({
    defaultValues: {
      content: "",
      image: "",
    }
  });
  
  const { register, handleSubmit ,reset } = form;
  const query =   useQueryClient();

  const { mutate:createCommentMutate, isPending ,data } = useMutation({
    mutationFn: createComment,
    onSuccess: () => {
      toast.success("Comment Created Successfully👍" ,{
        autoClose: 2000,
        closeOnClick:true,
      })
      reset();
      query.invalidateQueries({
        queryKey:querykey,
      })
    },
    onError: () => {
      toast.error("⚠️ Can`t create comment Now..." ,{
        autoClose: 2000,
        closeOnClick:true,
      })
    },

  });

  function handleCreateComment(values) {
     console.log("values:", values);
  console.log("postId:", postId);
      const formData = new FormData();
    if (!values.content && !values.image[0]) return;
    if (values.content) formData.append("content", values.content);
    if (values.image[0]) formData.append("image", values.image[0]);
    createCommentMutate(formData);
  }

  function createComment(formData) {
    return axios.post(
      `https://route-posts.routemisr.com/posts/${postId}/comments`,
      formData,
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("userToken")}`
        }
      }
    );
  }

  return (
    <div className="px-4 py-3 border-t border-gray-100 flex items-center gap-2">
     <Avatar isBordered size="md" src={logeduser?.data.data.user.photo} />

      <div className="flex-1 flex items-center gap-2 bg-gray-50 rounded-full px-4 py-2 border border-gray-100">
        <form
          onSubmit={handleSubmit(handleCreateComment)}
          className="flex-1 flex items-center justify-between"
        >
          <div className="flex flex-col">
            <input
              {...register("content")}
              type="text"
              placeholder="Write a comment..."
              className="flex-1 bg-transparent text-sm text-gray-700 outline-none placeholder-gray-400"
            />
            <label htmlFor="imageComment">
              <FaImage className="text-gray-500 cursor-pointer" />
            </label>
            <input
              {...register("image")}
              id="imageComment"
              type="file"
              hidden
            />
          </div>
          <button
            type="submit"
            disabled={isPending}
            className="disabled:bg-slate-950 disabled:cursor-not-allowed disabled:text-slate-200 bg-violet-400 p-2 rounded-full text-white hover:bg-violet-500 transition-colors cursor-pointer disabled:opacity-50"
          >
            {isPending ? <LuLoaderCircle className='animate-spin'/>:<FaShare className="text-lg" />}
            
          </button>
        </form>
      </div>
    </div>
  );
}