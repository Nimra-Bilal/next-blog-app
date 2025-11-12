import { assets } from '@/Assets/assets'
import Image from 'next/image'
import React from 'react'

const Footer = () => {
  return (
    <div className='flex flex-col justify-around items-center 
    gap-2 sm:gap-0 sm:flex-row bg-black py-5'>
<Image src={assets.logo_light} alt='' width={120}/>
<p className='text-sm text-white'>All Rights Reserved. Copywrite @blogger</p>
    <div className="flex">
        <Image src={assets.facebook_icon} width={40} alt=''/>
        <Image src={assets.twitter_icon} width={40} alt=''/>
        <Image src={assets.googleplus_icon} width={40} alt=''/>
    </div>
    </div>
  )
}

export default Footer