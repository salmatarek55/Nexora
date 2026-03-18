import React from "react";
import { Helmet } from "react-helmet";
import useProfileData from "../../hooks/useProfileData/useProfileData";
import { useQuery, useQueryClient, useMutation } from "@tanstack/react-query";
import axios from "axios";
import PostCard from "../PostCard/PostCard";
import LoadingSpinner from "../LoadingSpinner/LoadingSpinner";
import { MdEdit } from "react-icons/md";
import PostCreation from "./../PostCreation/PostCreation";
import { toast } from "react-toastify";

const PLACEHOLDER_IMAGE =
  "https://avatars.githubusercontent.com/u/86160567?s=200&v=4";
const PLACEHOLDER_COVER =
  "https://placehold.co/1200x300/e9d5ff/7c3aed?text=Cover+Photo";

export default function Profile() {
  const query = useQueryClient();
  const { data: logedUser, isLoading: profileLoading } = useProfileData();
  const user = logedUser?.data.data.user;

  function getUserPosts() {
    return axios.get(
      `https://route-posts.routemisr.com/users/${user?.id}/posts`,
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("userToken")}`,
        },
      },
    );
  }

  const { data: postsData, isLoading: postsLoading } = useQuery({
    queryKey: ["getUserPosts", user?.id],
    queryFn: getUserPosts,
    enabled: !!user?.id,
  });

  function uploadPhoto(formData) {
    return axios.put(
      `https://route-posts.routemisr.com/users/upload-photo`,
      formData,
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("userToken")}`,
        },
      },
    );
  }

  const { mutate: uploadPhotoMutate } = useMutation({
    mutationFn: uploadPhoto,
    onSuccess: () => {
      toast.success("Profile photo updated!");
      query.invalidateQueries({ queryKey: ["getMyProfile"] });
    },
    onError: () => {
      toast.error("Can't update photo now.");
    },
  });

  function handlePhotoChange(e) {
    const file = e.target.files[0];
    if (!file) return;
    const formData = new FormData();
    formData.append("photo", file);
    uploadPhotoMutate(formData);
  }

  if (profileLoading) return <LoadingSpinner />;

  return (
    <>
      <Helmet>
        <title>{user?.name} | Profile</title>
      </Helmet>

      <div className="max-w-2xl mx-auto">
        <div
          className="bg-white mt-10  rounded-2xl shadow-sm border border-gray-100 mx-2 -mt-4 relative z-10 px-5 pt-14 pb-5"
          style={{ boxShadow: "0 2px 12px rgba(139,92,246,0.08)" }}
        >

            <div className="absolute -top-10 start-5">
              <div className="relative">
                <img
                  src={user?.photo || PLACEHOLDER_IMAGE}
                  alt={user?.name}
                  className="w-20 h-20 rounded-full object-cover ring-4 ring-white shadow-md"
                  onError={(e) => {
                    e.target.src = PLACEHOLDER_IMAGE;
                  }}
                />
                <label className="absolute bottom-0 end-0 bg-violet-500 text-white rounded-full p-1 hover:bg-violet-600 transition-colors cursor-pointer">
                  <MdEdit className="text-xs" />
                  <input
                    type="file"
                    accept="image/*"
                    hidden
                    onChange={handlePhotoChange}
                  />
                </label>
              </div>
            </div>

            <div className="flex justify-between items-start">
              <div>
                <h1 className="text-xl font-bold text-gray-800">
                  {user?.name}
                </h1>
                <p className="text-sm text-gray-400">@{user?.username}</p>
                <p className="text-xs text-gray-400 mt-1">{user?.email}</p>
              </div>
            </div>
          </div>


        <PostCreation />

        {/* Posts */}
        <div className="mt-4">
          {postsLoading ? (
            <LoadingSpinner />
          ) : postsData?.data.data.posts?.length === 0 ? (
            <div className="text-center text-gray-400 py-10">No posts yet</div>
          ) : (
            postsData?.data.data.posts?.map((post) => (
              <PostCard key={post.id} PostDetails={post} />
            ))
          )}
        </div>
      </div>
    </>
  );
}
