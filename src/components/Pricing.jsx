import React from 'react'
import {pricingOptions} from "../constants"
import { CheckCircle2 } from "lucide-react";

export const Pricing = () => {
  return (
    <div className='mt-20'>
        <h3 className='text-white text-center text-3xl md:text-5xl lg:text-6xl tracking-wide'>Pricing</h3>
        <div className='text-white flex justify-center  mt-10 flex-wrap'>
            {
                pricingOptions.map((option,index)=>{
                    return(
                        <div key={index}  className="w-full  p-2 sm:w-1/2 lg:w-1/3">
                            <div className="p-10 border border-neutral-700 rounded-xl">
                                <div className='flex'>
                                    <h3 className='text-4xl font-medium'>{option.title}</h3>
                                    <p className="text-4xl">
                                        {option.title==="Pro" && (
                                            <span className="bg-gradient-to-r from-orange-500 to-red-400 text-transparent bg-clip-text text-xl mb-4 ml-2">
                                                (Most Popular)
                                            </span>
                                        )}
                                    </p>
                                </div>
                                <p className="my-8">
                                    <span className="text-5xl mt-6 mr-2">{option.price}</span>
                                    <span className="text-neutral-400 tracking-tight">/Month</span>
                                </p>
                                <div className='mt-8'>
                                    {
                                        option.features.map((feature,index)=>{
                                            return(
                                                <div key={index} className="mt-8 flex items-center">
                                                    <CheckCircle2 />
                                                    <div className="ml-2">{feature}</div>
                                                </div>
                                            )
                                        })
                                    }
                                </div>
                                <button className='border border-orange-800 rounded-lg  w-full mt-12 py-1 text-white hover:bg-orange-800'>Subscribe</button>
                            </div>
                        </div>
                    )
                })
            }
        </div>
    </div>
  )
}
