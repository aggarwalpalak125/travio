import React from 'react'
import { suggestions } from '@/app/_components/Hero';
import { div } from 'motion/react-client';

function EmptyBoxState({onSelectOption}:any) {
    return (
        <div>
            <div className='mt-10 text-center flex flex-col items-center justify-center space-y-4'>
                <h2 className='text-3xl md:text-4xl font-extrabold leading-tight'>
                    <span className='text-primary'>Plan smarter.</span> Travel better ✈️
                </h2>
                <p className='text-gray-600 max-w-xl text-base md:text-lg'>
                    Experience seamless travel planning powered by intelligence. From destinations to day-by-day plans — relax, while our AI curates the perfect escape for you.
                </p>

            </div>
            <div className='flex flex-col gap-5  '>
                {suggestions.map((suggest, index) => (
                    <div key={index} onClick={()=> onSelectOption(suggest.title)} className='flex items-center gap-2 border rounded-xl p-3 cursor-pointer hover:bg-blue-500 hover:text-white' >
                        {suggest.icon}
                        <h2 className='text-lg'>{suggest.title}</h2>
                    </div>
                )
                )}
            </div>

        </div>
    )
}

export default EmptyBoxState
