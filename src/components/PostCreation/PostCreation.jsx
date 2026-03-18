import {
  Avatar,
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
  useDisclosure,
  Divider,
} from "@heroui/react";
import React, { useRef, useState } from "react";
import { IoIosCloseCircle } from "react-icons/io";
import { FaImage } from "react-icons/fa";
import axios from "axios";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { LuLoaderCircle } from 'react-icons/lu';
import { toast } from "react-toastify";
import useProfileData from './../../hooks/useProfileData/useProfileData';
const PLACEHOLDER_IMAGE = "https://avatars.githubusercontent.com/u/86160567?s=200&v=4";
export default function PostCreation() {
  const { isOpen, onOpen, onOpenChange } = useDisclosure();
 const [isUploaded, setIsUploaded] = useState(false);
 const imageInput =  useRef(100);
 const textInput =  useRef(100);
const query =useQueryClient();
const {data:logeduser}= useProfileData();
// function add image to post 
 function handleImagePreview(e){
    console.log("changed" , e.target.files[0]); // will send to back end
    // constructor  in js => files/ images
   const path= URL.createObjectURL( e.target.files[0]);
   setIsUploaded(path);
    
 }
// ///////////////////////////////////////
// function remove image (click exit)
function handleRemoveImage(e){
  setIsUploaded(false);
  // empty input value to null
   imageInput.current.value ="";
}
// /////////////////////////////////////
// collect data to prepare formData that will be sent to back end
function prepareData(){
  const formData = new FormData();
  if(textInput.current.value){
      formData.append("body",textInput.current.value);
  }
  
  if(imageInput.current.files[0]){
      formData.append("image",imageInput.current.files[0]);
  }
  
  return formData;
}
/////////////////////////
// api => create post
function createPost(){
 return axios.post(`https://route-posts.routemisr.com/posts`,prepareData(),{
     headers:{
      Authorization: `Bearer ${localStorage.getItem("userToken")}`,
     }
  })
}
///////////////////////////////////
const { mutate, data, isPending } = useMutation({
  mutationFn: createPost,
  onSuccess: () => {
  toast.success("Post created successfully👍", {
    closeOnClick: true,
    autoClose: 2000,
  });
  query.invalidateQueries({ queryKey: ["getAllPosts"] });
  query.invalidateQueries({ queryKey: ["getUserPosts"] });
  textInput.current.value = "";
  setIsUploaded(false);
  if (imageInput.current) imageInput.current.value = "";
  onOpenChange(false);
},
  onError: () => {
    toast.error("Can't edit post now..", {
      closeOnClick: true,
      autoClose: 2000,
    });
  }
});
//////////////////////////////////////////////
  return (
    <div className="max-w-xl mx-auto my-4 bg-slate-100/80 p-2 rounded-2xl ">
      <div className="flex gap-2">
        <Avatar
          isBordered
          size="md"
          src={logeduser?.data.data.user.photo || PLACEHOLDER_IMAGE}
        />
        <input
          onClick={onOpen}
          type="text"
          className="w-full bg-slate-200 rounded-2xl focus:outline-violet-300 placeholder:px-5"
          placeholder="What is on Your Mind ?"
          readOnly
        />
      </div>

      {/* //////////////////////// */}
      {/* modal */}
      <div>
        <Modal isOpen={isOpen} onOpenChange={onOpenChange} >
          <ModalContent>
            {(onClose) => (
              <>
                <ModalHeader className="flex flex-col text-center -mb-1 text-violet-800 gap-1">
                  Create Post
                </ModalHeader>
                <Divider className="bg-gray-200" />
                <ModalBody>
                  {/* Body & image to create post */}

                  <textarea
                    className="w-full bg-slate-200 rounded-2xl p-2  focus:outline-violet-800 placeholder:px-1"
                    placeholder="Create post"
                    ref={textInput}
                  ></textarea>
                  {isUploaded && <div className="relative">
                    <img
                      alt="Woman listing to music"
                      className="object-cover rounded-2xl"
                      height={200}
                      src={isUploaded}
                    />
                    <IoIosCloseCircle onClick={handleRemoveImage}  className="absolute end-2 cursor-pointer top-1 text-gray-500 text-2xl"/>
                  </div>}
                </ModalBody>
                <ModalFooter className="flex items-center">
                  <label >
                    <FaImage className="text-violet-800 text-2xl cursor-pointer  " />
                    <input type="file" ref={imageInput} hidden onChange={handleImagePreview}/>
                  </label>
                  <Button color="danger" variant="light" onPress={onClose}>
                    Close
                  </Button>
                  <button
                    disabled={isPending}
                    className="disabled:bg-slate-950 disabled:text-slate-200 disabled:cursor-not-allowed  bg-violet-800 text-[16px] py-2 px-3 rounded-2xl text-white hover:bg-violet-900 transition-colors cursor-pointer disabled:opacity-50"
                    color="primary"
                    onClick={function (){
                      mutate()   
                    }}
                    
                  >
                    {isPending ? <LuLoaderCircle className='animate-spin'/>: "Create" }
                  </button>
                </ModalFooter>
              </>
            )}
          </ModalContent>
        </Modal>
      </div>
    </div>
  );
}
