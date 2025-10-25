"use client"
import React, { use } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { SignInButton } from '@clerk/nextjs'
import { useUser } from '@clerk/nextjs'

const menuOptions =[
    {
        name : 'Home',
        path : '/'
    },
     {
        name : 'Pricing',
        path : '/pricing'
    },
     {
        name : 'Contact Us',
        path : '/contact-us'
    }
]


function Header  () {
    const {user} = useUser();


  return (
    <div className='flex justify-between items-center p-4'> 
    {/* here we need logo + menu options+ get strated button */}

    {/* LOGO  */}
    <div className='flex items-center gap-2'>

    
    <Image  src = {'/logo.svg'} alt = 'logo' width={100}  height={100}/>
        <h2 className='font-bold text-6xl'>Travio</h2>
    </div>

    {/* MENU OPTIONS */}

    <div className = 'flex gap-12 items-center ' 
        >
        {menuOptions.map((menu, index) =>(
            <Link href={menu.path} key={menu.path}>
          
            <h2 className=' font-bold text-4xl hover:scale-120 transition-all hover:text-primary'>{menu.name}</h2>
              </Link>
        ))}
    </div>

    {/* GET STARTED BUTTON  */}
      {!user ? <SignInButton mode='modal'>
    <Button className='text-3xl'>
        Get Started
    </Button>
    </SignInButton> : <Link href = '/create-new-trip'>
    <Button className='hover:cursor-pointer'>
        Create New Trip 
    </Button></Link> }  
    </div>
  )
}

export default Header
