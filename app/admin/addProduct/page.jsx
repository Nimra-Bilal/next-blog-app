'use client'
import React, { useState } from 'react'
import Image from 'next/image'
import { assets } from '@/Assets/assets'
import axios from 'axios'
import { toast } from 'react-toastify'

const page = () => {
    const [image,setImage] =useState(false)
    const [data , setData]= useState({
      title:"",
      description:"",
      category:"startup",
      author:"ALex Bennett",
      authImg:"/author_img.png",
    })
    const onChangeHandler = (event)=>{
      const name = event.target.name;
    const value = event.target.value;
  setData(data=>({...data,[name]:value}))
  console.log(data);

  
  }

  const onSubmitHandler= async(e)=>{
e.preventDefault();
const formData=new FormData();
formData.append('title',data.title);
formData.append('description',data.description);
formData.append('category',data.category);
formData.append('author',data.author);
formData.append('authImg',data.authImg);
formData.append('image',image);
 const response = await axios.post('/api/blog' , formData);
//  if (response.data.success) {
//   toast.success(response.data.msg)
//  } 
//  else{
//  toast.error("Error");
//  console.log(error.response.data);

//  }
try {
  const response = await axios.post("/api/blog", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  if (response.data.success) {
    toast.success(response.data.msg);
    setImage(false)
    setData({ title:"",
      description:"",
      category:"startup",
      author:"ALex Bennett",
      authImg:"/author_img.png",})
  } else {
    toast.error("Error");
  }
} catch (error) {
  console.error(error.response?.data || error.message);
  toast.error("Request failed!");
}

  }
 
  return (
    <>
    <form onSubmit={onSubmitHandler} className='pt-5 px-5 sm:pt-12 sm:pl-16  '>
        <p className='text-xl '>Upload Thumbnail</p>
        <label htmlFor="image">
            <Image className='mt-4' alt='' src={!image?assets.upload_area:URL.createObjectURL(image)} width={140} height={70}/>
         </label>  
           <input onChange={(e)=>setImage(e.target.files[0])} type="file" id='image' hidden required />
        <p className="text-xl mt-4 ">Blog Title</p>
        <input name='title' onChange={onChangeHandler} value={data.title} className='w-full sm:w-[500px] mt-4 px-4 py-3 border' required placeholder='Type here' type="text" />
        <p className="text-xl mt-4 ">Blog Description</p>
        <textarea name='description' onChange={onChangeHandler} value={data.description} className='w-full sm:w-[500px] mt-4 px-4 py-3 border' required placeholder='Write content here' rows={6} type="text" />
<p className='text-xl mt-4'>Blog Category</p>       
<select className=' w-40 py-3 border text-gray-500 m-4 px-4 ' value={data.category} onChange={onChangeHandler} name="category" >
  <option value="startup">
StartUp
  </option>
   <option value="technology">
Technology
  </option>
   <option value="lifestyle">
Lifestyle
  </option>
</select>
<br />
<button className='mt-8 py-3 m-4 px-4 w-40 h-12 bg-black text-white' type="submit">ADD BLOG</button>
       
    </form> 
    <div className=''>

        </div>
    </>
  )
}

export default page