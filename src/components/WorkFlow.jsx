import React from "react";
import codeImg from "../assets/code.jpg";
import {checklistItems} from "../constants"
import { CheckCircle2 } from "lucide-react";

export const WorkFlow = () => {
  return (
    <div className="mt-20">
      <h2 className=" text-center text-white  tracking-wide text-4xl md:text-5xl lg:text-6xl">
        Accelerate Your <span className="bg-gradient-to-r from-orange-500 to-orange-800 text-transparent bg-clip-text">Coding flow</span>
      </h2>
      {/* workflow  */}
      <div className="flex flex-col lg:flex-row gap-6 mt-6">
        {/* left  */}
        <div className="pt-2 w-full lg:w-1/2">
            <img src={codeImg} alt="workflow" />
        </div>
        {/* right  */}
        <div className="w-full lg:w-1/2">
            {
                checklistItems.map((item,index)=>{
                    return(
                        <div key={index}  className="flex mb-6 mt-6 gap-4">
                            <div className="text-green-400 h-10 w-10 p-2 bg-neutral-900 flex justify-center items-center rounded-full">{<CheckCircle2 />}</div>
                            <div>
                                <h5 className="mt-1 mb-2 text-2xl text-white">{item.title}</h5>
                                <p className="text-lg text-neutral-500">{item.description}</p>
                            </div>
                        </div>
                    )
                })
            }
        </div>
      </div>
    </div>
  
  );
};
