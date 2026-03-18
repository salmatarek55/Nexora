
import React from 'react'
import FormateDate from './../FormateDate/FormateDate';
import { SlLike } from "react-icons/sl";
import { FaRegComment } from "react-icons/fa";

const PLACEHOLDER_IMAGE = "https://avatars.githubusercontent.com/u/86160567?s=200&v=4";

export default function Comment({ comment }) {
  return (
    <div className="bg-gray-50 border-t border-gray-100 px-4 py-3">
      <div className="flex items-start gap-2">
        <img
          className="w-8 h-8 rounded-full object-cover ring-1 ring-violet-200 flex-shrink-0 mt-1"
          src={comment.commentCreator.photo}
          alt={comment.commentCreator.name}
          onError={(e) => { e.target.src = PLACEHOLDER_IMAGE }}
        />
                        {/* ////////////////////////// */}
        <div className="flex-1">
          <div className="bg-white rounded-2xl px-3 py-2 shadow-sm border border-gray-100 inline-block max-w-full">
            <p className="text-sm font-semibold text-gray-800">
              {comment.commentCreator.name}
              <span className="text-xs text-gray-400 font-normal ms-2">
                @{comment.commentCreator.username}
              </span>
            </p>
            {comment.content && (
              <p className="text-sm text-gray-600 mt-0.5 leading-relaxed">
                {comment.content}
              </p>
            )}
            {comment.image && (
              <img
                src={comment.image}
                alt="Comment image"
                className="w-full h-full object-cover mt-2 rounded-lg"
              />
            )}
          </div>
                         {/* //////////////////////////////////// */}
          {/* likes,replies */}
          <div className="flex items-center gap-4 mt-1 px-1">
            <span className="text-xs text-gray-400">{FormateDate(comment.createdAt)}</span>
            <button className="text-xs text-gray-500 hover:text-violet-600 font-medium transition-colors cursor-pointer flex items-center gap-1">
              <SlLike className="text-xs" /> Like
            </button>
            <button className="text-xs text-gray-500 hover:text-violet-600 font-medium transition-colors cursor-pointer flex items-center gap-1">
              <FaRegComment className="text-xs" /> Reply
            </button>
            {comment.repliesCount > 0 && (
              <span className="text-xs text-violet-400 font-medium">
                {comment.repliesCount} replies
              </span>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
