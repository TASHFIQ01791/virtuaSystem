import React from 'react'
import {features} from '../constants/index.jsx'
export const FeatureSection = () => {
  return (
    <div className='mt-20'>
        <div className="text-center">
            <span className='bg-neutral-900  text-orange-500 uppercase px-3 py-1 rounded-xl text-sm font-medium'>Features</span>
            <h2 className='mt-10 text-white  tracking-wide text-4xl md:text-5xl lg:text-6xl '>Easily build <span className='bg-gradient-to-r from-orange-500 to-orange-800 text-transparent bg-clip-text'>your code</span></h2>
        </div>
        <div className='flex flex-wrap text-white '>
            {
                features.map((feature,index)=>{
                    return(
                        <div key={index} className='flex gap-6 mt-14 w-full md:w-1/2 lg:w-1/3'> 
                            {/* icon */}
                            <div className='h-10 w-10 bg-neutral-900 p-3 rounded-full flex justify-center items-center text-orange-800'>{feature.icon}</div>
                            <div className="">
                                <h2 className='text-xl'>{feature.text}</h2>
                                <p className='text-neutral-600 text-lg mt-10'>{feature.description}</p>
                            </div>
                        </div>
                    )
                })
            }
        </div>
    </div>
  )
}
  


