import React from 'react'
import Image from 'next/image'
import { assets } from '@/Assets/assets'
const BlogTableItem = ({authImg,title,author,date,deleteBlog , mongoId}) => {
  const blogDate = new Date(date);

  return (
    <tr className='bg-white border-b'>
        <th scope='row' className='items-center gap-3 sm:flex px-6 py-4 font-medium text-gray-900 whitespace-nowrap'>
<Image src={authImg?authImg:assets.profile_icon} 
className=' ' alt='' width={40} height={40}

/>
<p>{author?author:"no author"}</p>
        </th>
        <td className='px-6 py-4'>
            {title?title:"no title"}
        </td>
         <td className='px-6 py-4'>
            {blogDate.toDateString()}
        </td>
         <td onClick={()=>deleteBlog(mongoId)} className='px-6 py-4 cursor-pointer'>
            {"x"}
        </td>
    </tr>
  )
}

export default BlogTableItem