'use client'

import { assets, blog_data } from '@/Assets/assets'
import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
const BlogItem = ({title,description,category,image,id}) => {
  return (
    <div className='max-w-[330px] sm:max-w-[300px]
     bg-white border border-black hover:shadow-[-7px_7px_0px_#000000]'>
       <Link href={`/blogs/${id}`}>
       <Image src={image} width={400} height={400} className='border-b border-black' alt='' />
      </Link> 
       <p className='ml-5 mt-5 px-1 inline-block bg-black text-white text-sm'>
          {category}</p>
          <div className="p-5">
            <h5 className='mb-2 text-lg font-medium text-gray-500 tracking-tight '>
              {title}
            </h5>
           <p
  className='mb-3 text-sm text-gray-700 tracking-tight line-clamp-6'
  dangerouslySetInnerHTML={{ __html: description.slice(0, 120) }}
/>
 
            {/* <p className='mb-3 text-sm text-gray-700 tracking-tight '>
              {description}</p> */}
              <Link href={`/blogs/${id}`} className='inline-flex items-center py-2 font-semibold text-center'>
                Read More ... <Image width={12} className='ml-2' src={assets.arrow} alt=''/>
              </Link>
          </div>
        </div>
  )
}

export default BlogItem