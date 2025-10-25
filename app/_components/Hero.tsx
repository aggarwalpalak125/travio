"use client"
import React, { use } from 'react'
import { Textarea } from '@/components/ui/textarea'
import { useUser } from '@clerk/nextjs'
import { Button } from '@/components/ui/button'
import { useRouter } from 'next/navigation'
import { Send, Globe2, Landmark, Plane, ArrowDown } from 'lucide-react';
import { HeroVideoDialog } from "@/components/ui/hero-video-dialog"

export const suggestions = [
    {
        title: 'Create New Trip',
        icon: <Globe2 className='text-blue-400 h-5 w-5 ' />

    },
    {
        title: 'Inspire me where to go',
        icon: <Plane className='text-green-500 h-5 w-5 ' />

    },
    {
        title: 'Discover Hidden Gems',
        icon: <Landmark className='text-orange-500 h-5 w-5 ' />

    },
    {
        title: 'Adventure Destination',
        icon: <Globe2 className='text-yellow-600 h-5 w-5 ' />

    }

]
function Hero() {


    const { user } = useUser();
    // With this hook you can access the user object and its properties, such as user.firstName, user.lastName, user.emailAddresses, etc.

    const router = useRouter();

    const onSend = () => {
        if (!user) {
            router.push('/sign-in')
            return;
        }
        //navigate to create trip planner web screen
        router.push('/create-new-trip')
    }
    return (


        <div className='mt-24 flex items-center justify-center'>

            {/* CONTENT */}

            <div className='max-w-5xl w-full text-center space-y-6'>

                <h1 className='text-5xl text-blue-700 font-bold'>Discover. Plan. Go. – The Future of Travel.</h1>

                <br />
                <br />
                <h1 className='text-xl md:text-5xl font-bold'>Meet  <span className='text-primary'> <u>Travio</u></span> — Your Smart Travel Buddy </h1>
                <p className='text-lg font-bold text-primary'>You pick the place, I’ll craft the trip — from tickets to hotels to adventures within seconds.</p>

                {/* INPUT BOX  */}
                <div>
                    <div className='border-4 rounded-2xl  p-4 relative h-50'>
                        <div>
                            <Textarea placeholder=' Create a trip from Paris to New York. ' className=' w-full h-28 bg-transparent border-none focus-visible:ring-0 shadow-none resize-none' />
                            <Button size={'icon'} className='absolute bottom-6 right-6 hover:bg-white hover:text-black cursor-pointer hover:border-black border-2  rounded-5xl  ' onClick={() => onSend()}>
                                <Send className='h-4 w-4' />


                            </Button>
                        </div>
                    </div>
                </div>
                {/* SUGGESTION LIST  */}

                <div className='flex gap-20 items-center p-5 '>
                    {suggestions.map((suggest, index) => (
                        <div key={index} className='flex items-center gap-2 border rounded-full p-2 cursor-pointer hover:bg-blue-500 hover:text-white' >
                            {suggest.icon}
                            <h2 className='text-sm'>{suggest.title}</h2>
                        </div>
                    )
                    )}
                </div>

                {/* VIDEO SECTION  */}
                <div className='flex items-center justify-center'>

                    <h2 className=' flex items-center my-7 mt-14  gap-2 text-center text-2xl'>Not Sure Where to Start? <strong> See How it works!! </strong> <ArrowDown size={35} /></h2>

                </div>
                <HeroVideoDialog
                    className="block dark:hidden "
                    animationStyle="from-center"
                    videoSrc="https://www.youtube.com/embed/fEErySYqItI?si=P_Pk37hMgV2YRqvg"
                    thumbnailSrc="https://mma.prnewswire.com/media/2401528/1_MindtripProduct.jpg?p=facebook
"
                    thumbnailAlt="Dummy Video Thumbnail"


                />







            </div>











        </div>
    )
}

export default Hero
