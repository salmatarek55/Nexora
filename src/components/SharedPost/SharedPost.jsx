import React from 'react'
import FormateDate from './../FormateDate/FormateDate';
import { Divider } from '@heroui/react';

export default function SharedPost({sharedPost}) {
  return (
              <div className="border border-violet-100 rounded-xl p-3 bg-violet-200/50 mt-1">
            <div className="flex items-center gap-2 mb-2">
              <img
                className="w-7 h-7 rounded-full object-cover ring-1 ring-violet-200"
                src={sharedPost.user?.photo || PLACEHOLDER_IMAGE}
                alt={sharedPost.user?.username}
                onError={(e) => { e.target.src = PLACEHOLDER_IMAGE }}
              />
              <div>
                <p className="text-xs font-semibold text-gray-700">{sharedPost.user?.username}</p>
                <p className="text-xs text-gray-400">{FormateDate(sharedPost.createdAt)}</p>
              </div>
            </div>
            <Divider className='bg-gray-300 mb-1' />
            {sharedPost.body && (
              <p className="text-gray-600 text-sm leading-relaxed mb-2">{sharedPost.body}</p>
              
            )}

            {sharedPost.image && <img src={sharedPost.image} alt={sharedPost.body || "post image"} className="w-full rounded-xl object-cover max-h-96"/>}
          </div>
  )
}
