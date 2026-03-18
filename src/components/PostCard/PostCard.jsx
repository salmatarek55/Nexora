import {
  Card,
  CardHeader,
  CardBody,
  CardFooter,
  Divider,
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  useDisclosure,
  Dropdown,
  DropdownTrigger,
  DropdownMenu,
  DropdownItem,
  Button,
} from "@heroui/react";
import FormateDate from "../FormateDate/FormateDate";
import { SlLike } from "react-icons/sl";
import { FaImage, FaRegComment } from "react-icons/fa";
import { PiShareFat } from "react-icons/pi";
import Comment from "./../Comment/Comment";
import SharedPost from "../SharedPost/SharedPost";
import { AiFillLike } from "react-icons/ai";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import CommentCreation from "../CommentCreation/CommentCreation";
import { BsThreeDotsVertical } from "react-icons/bs";
import { MdDelete, MdEdit } from "react-icons/md";
import useProfileData from "../../hooks/useProfileData/useProfileData";
import { toast } from "react-toastify";
import { useRef, useState } from "react";
import { LuLoaderCircle } from "react-icons/lu";
import { IoIosCloseCircle } from "react-icons/io";


const PLACEHOLDER_IMAGE =
  "https://avatars.githubusercontent.com/u/86160567?s=200&v=4";

export default function PostCard({ PostDetails, isPostDetailsPage = false }) {
  const { isOpen, onOpen, onOpenChange } = useDisclosure();

  const {
    body,
    image,
    createdAt: postCreatedAt,
    user,
    topComment,
    likesCount,
    commentsCount,
    sharesCount,
    sharedPost,
    id,
    likes,
  } = PostDetails;
  
  const { username, photo, _id: idOfUserpost } = user;
  const navigate = useNavigate();
  const query = useQueryClient();
  // console.log(PostDetails);
  const userId = idOfUserpost;

  //  get user that login
  const { data: profileLogin } = useProfileData();
  // console.log(profileLogin?.data.data.user._id);

  const userLogin = profileLogin?.data.data.user._id;
  const isLiked = likes?.includes(userLogin);
  // console.log(userLogin);
  // console.log(userId);

  // get post comments
  function getPostComments() {
    return axios.get(`https://route-posts.routemisr.com/posts/${id}/comments`, {
      headers: {
        AUTHORIZATION: `Bearer ${localStorage.getItem("userToken")}`,
      },
    });
  }
  // query of  post comments
  const { isError, isLoading, error, data } = useQuery({
    queryKey: ["getPostComments", id],
    queryFn: getPostComments,
    enabled: isPostDetailsPage,
    retry: 3,
    retryDelay: 1000,
  });

  //delete post
  function deletePost() {
    return axios.delete(`https://route-posts.routemisr.com/posts/${id}`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("userToken")}`,
      },
    });
  }

  // mutation of delete post
  const { isPending, mutate } = useMutation({
    mutationFn: deletePost,
    onSuccess: () => {
      toast.success("Post deleted successfully", {
        closeOnClick: true,
        autoClose: 3000,
      });
      query.invalidateQueries({ queryKey: ["getAllPosts"] });
      query.invalidateQueries({ queryKey: ["getUserPosts"] });
      navigate("/");
    },
    onError: () => {
      toast.error("Can`t delete this post Now.", {
        closeOnClick: true,
        autoClose: 3000,
      });
    },
  });

  //  edit post
  const editTextInput = useRef(null);
  const editImageInput = useRef(null);
  const [editImagePreview, setEditImagePreview] = useState(image);
  const [imageRemoved, setImageRemoved] = useState(false);
  function prepareFormDataOfPost() {
    const formData = new FormData();

    if (editImageInput.current?.files?.[0]) {
      formData.append("image", editImageInput.current.files[0]);
    } else if (imageRemoved) {
      formData.append("image", "");
    }
    if (editTextInput.current?.value !== undefined) {
      formData.append("body", editTextInput.current?.value);
    }

    return formData;
  }

  function handleRemoveImage(e) {
    setEditImagePreview(null);
    editImageInput.current.value = "";
    setImageRemoved(true);
  }

  function editPost() {
    const formData = prepareFormDataOfPost();
    return axios.put(
      `https://route-posts.routemisr.com/posts/${id}`,
      formData,
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("userToken")}`,
        },
      },
    );
  }

  const { mutate: editMutate, isPending: editPending } = useMutation({
    mutationFn: editPost,
    onSuccess: (res) => {
      toast.success("Post edited successfully", {
        closeOnClick: true,
        autoClose: 3000,
      });
      query.invalidateQueries({ queryKey: ["getAllPosts"] });
      query.invalidateQueries({ queryKey: ["getUserPosts"] }); // ← زودي دي
      setEditImagePreview(res.data.data.post?.image);
      onOpenChange(false);
    },
    onError: () => {
      toast.error("Can't edit post now..", {
        closeOnClick: true,
        autoClose: 3000,
      });
    },
  });

  // like post

  function likePost() {
    return axios.put(
      `https://route-posts.routemisr.com/posts/${id}/like`,
      {},
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("userToken")}`,
        },
      },
    );
  }

  const { mutate: likeMutate } = useMutation({
    mutationFn: likePost,
    onSuccess: () => {
      query.invalidateQueries({ queryKey: ["getAllPosts"] });
      query.invalidateQueries({ queryKey: ["getUserPosts"] });
    },
    onError: () => {
      toast.error("can't send like Now...");
    },
  });

  // share post

  function sharePost() {
    return axios.post(
      `https://route-posts.routemisr.com/posts/${id}/share`,
      {},
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("userToken")}`,
        },
      },
    );
  }

  const { mutate: shareMutate } = useMutation({
    mutationFn: sharePost,
    onSuccess: () => {
      toast.success("Post shared successfully!");
      query.invalidateQueries({ queryKey: ["getAllPosts"] });
      query.invalidateQueries({ queryKey: ["getUserPosts"] });
    },
    onError: () => {
      toast.error("Can't share this post now.");
    },
  });
  // console.log("postComments:", data?.data.data.comments);

  // when no image ond body in post
  if (!body && !image && !sharedPost) return;
  return (
    <Card
      className="max-w-xl mx-auto my-4 bg-white rounded-2xl shadow-md shadow-violet-100 border border-gray-100 overflow-hidden"
      style={{ boxShadow: "0 2px 12px rgba(139,92,246,0.08)" }}
    >
      <CardHeader className="flex justify-between">
        <div className="flex items-center gap-3 py-1">
          <img
            className="w-10 h-10 rounded-full object-cover ring-2 ring-gray-400/50"
            alt={username}
            height={40}
            radius="sm"
            src={photo}
            width={40}
            onError={(e) => {
              console.log(e.target.src);

              e.target.src = PLACEHOLDER_IMAGE;
            }}
          />
          <div className="flex flex-col">
            <p className="font-semibold text-gray-800/80 text-sm">{username}</p>
            <p className="text-xs text-gray-400">
              {FormateDate(postCreatedAt)}
            </p>
          </div>
        </div>

        {userId === userLogin && (
          <>
            <Dropdown>
              <DropdownTrigger>
                <BsThreeDotsVertical className=" text-2xl -mt-2 me-1 hover:text-violet-500 transition-all duration-200  text-slate-800 cursor-pointer" />
              </DropdownTrigger>
              <DropdownMenu aria-label="Static Actions" variant="faded">
                <DropdownItem
                  key="edit"
                  textValue="Edit Post"
                  onClick={() => {
                    onOpen();
                    setEditImagePreview(image);
                    setImageRemoved(false);
                  }}
                >
                  <div className="flex gap-2">
                    <MdEdit className="mt-0.5" />
                    Edit Post
                  </div>
                </DropdownItem>
                <DropdownItem
                  key="delete"
                  textValue="Delete Post"
                  className="text-danger"
                  color="danger"
                >
                  <div className="flex gap-2" onClick={mutate}>
                    <MdDelete className="mt-0.5" />
                    Delete Post
                  </div>
                </DropdownItem>
              </DropdownMenu>
            </Dropdown>

            <Modal isOpen={isOpen} onOpenChange={onOpenChange}>
              <ModalContent>
                <ModalHeader className="flex flex-col gap-1 text-center text-violet-600">
                  Edit Post
                </ModalHeader>
                <ModalBody>
                  <textarea
                    defaultValue={body}
                    className="w-full bg-slate-100 rounded-2xl p-3 focus:outline-violet-600 placeholder:px-1  "
                    placeholder="Edit your post..."
                    ref={editTextInput}
                  />

                  {editImagePreview && (
                    <div className="relative inline-block w-full">
                      <img
                        src={editImagePreview}
                        alt="post image"
                        className="w-full object-cover rounded-2xl"
                      />
                      <button
                        type="button"
                        onClick={handleRemoveImage}
                        className="absolute top-2 end-2 bg-black/50 text-white rounded-full p-1 hover:bg-black/70 transition-colors cursor-pointer"
                      >
                        <IoIosCloseCircle className="text-2xl" />
                      </button>
                    </div>
                  )}

                  <label className="flex items-center gap-2 cursor-pointer text-center text-violet-600 w-fit">
                    <FaImage className="text-xl" />
                    <span className="text-sm">
                      {editImagePreview ? "Change Image" : "Add Image"}
                    </span>
                    <input
                      type="file"
                      ref={editImageInput}
                      hidden
                      onChange={(e) =>
                        setEditImagePreview(
                          URL.createObjectURL(e.target.files[0]),
                        )
                      }
                    />
                  </label>
                </ModalBody>
                <ModalFooter>
                  <Button
                    color="danger"
                    variant="light"
                    onPress={() => onOpenChange(false)}
                  >
                    Close
                  </Button>
                  <Button
                    className="bg-violet-600 text-[16px] disabled:cursor-not-allowed  text-white"
                    color="primary"
                    onPress={() => editMutate()}
                    disabled={editPending}
                  >
                    {editPending ? (
                      <LuLoaderCircle className="animate-spin" />
                    ) : (
                      "Edit"
                    )}
                  </Button>
                </ModalFooter>
              </ModalContent>
            </Modal>
          </>
        )}
      </CardHeader>

      {/* ///////////// */}
      <Divider className="bg-gray-100" />
      <CardBody className="px-4 py-3 gap-0">
        {body && (
          <p className="text-gray-700 text-sm leading-relaxed mb-3">{body}</p>
        )}
        {image && (
          <img
            src={image}
            alt={body || "post image"}
            className="w-full rounded-xl object-cover max-h-96"
          />
        )}

        {/* Shared Post */}
        {sharedPost && <SharedPost sharedPost={sharedPost} />}
      </CardBody>

      {/* //////////////////////// */}
      {/* Likes & Comments & Shares Count */}
      {(likesCount > 0 || commentsCount > 0 || sharesCount > 0) && (
        <>
          <Divider className="bg-gray-200" />
          <div className="flex justify-between px-4 py-1.5">
            {likesCount > 0 && (
              <div className="flex items-center gap-0.5 text-[16px] text-gray-500 text-semibold ">
                <AiFillLike className="text-violet-300 text-[18px]" />
                {likesCount}
              </div>
            )}
            <div className="flex items-center gap-3 ms-auto">
              {commentsCount > 0 && (
                <span className="text-[16px] text-gray-400 text-semibold">
                  {commentsCount} comments
                </span>
              )}
              {sharesCount > 0 && (
                <span className="text-[16px] text-gray-400 text-semibold">
                  {sharesCount} shares
                </span>
              )}
            </div>
          </div>
        </>
      )}
      {/* /////////////////////////////////////// */}
      <CardFooter>
        <div className="flex justify-between pt-0.5 pb-1 w-full  ">
          <button
            onClick={() => likeMutate()}
            className={`flex items-center text-[17px] gap-1.5 px-4 py-1 rounded-xl transition-all duration-200 text-sm font-medium w-full justify-center cursor-pointer
    ${
      isLiked
        ? "text-violet-600 bg-violet-50"
        : "text-gray-500 hover:bg-violet-50 hover:text-violet-600"
    }`}
          >
            {isLiked ? (
              <AiFillLike className="text-base text-violet-600" />
            ) : (
              <SlLike className="text-base" />
            )}
            {isLiked ? "Liked" : "Like"}
          </button>
          <button className="flex items-center text-[17px]  gap-1.5 px-4 py-1 rounded-xl text-gray-500 hover:bg-violet-50 hover:text-violet-600 transition-all duration-200 text-sm font-medium w-full justify-center cursor-pointer">
            <Link to={`/postdetails/${id}`} className="flex gap-1.5 px-4 py-1 ">
              <FaRegComment className="text-base mt-1" />
              Comment
            </Link>
          </button>
          <button
            onClick={() => shareMutate()}
            className="flex items-center text-[17px]  gap-1.5 px-4 py-1 rounded-xl text-gray-500 hover:bg-violet-50 hover:text-violet-600 transition-all duration-200 text-sm font-medium w-full justify-center cursor-pointer"
          >
            <PiShareFat className="text-base" />
            Share
          </button>
        </div>
      </CardFooter>
      {/* ////////////////////////////////// */}
      {/* create comment */}
      <CommentCreation
        postId={id}
        querykey={isPostDetailsPage ? ["getPostComments", id] : ["getAllPosts"]}
      />

      {/* /////////////////////////////// */}
      {/* display comments */}
      {isPostDetailsPage === false && topComment != null && (
        <Comment comment={topComment} />
      )}
      {/* ////////////////// */}
      {isPostDetailsPage &&
        data?.data.data.comments.map((currentComment) => (
          <Comment key={currentComment._id} comment={currentComment} />
        ))}
    </Card>
  );
}
