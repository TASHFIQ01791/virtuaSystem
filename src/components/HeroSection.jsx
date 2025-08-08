import React from "react";
import video1 from "../assets/video1.mp4";
import video2 from "../assets/video2.mp4";

export const HeroSection = () => {
  return (
    <div className="flex flex-col items-center lg:mt-15 ">
        {/* heading  */}
      <h1 className="text-4xl text-white sm:text-6xl lg:text-7xl text-center tracking-wide">
        VirtualR build tools{" "}
        <span className="bg-gradient-to-r from-orange-500 to-orange-800 text-transparent bg-clip-text">
          for developers
        </span>
      </h1>
      {/* text  */}
      <p className="text-neutral-500 text-xl font-semibold text-center mt-10 max-w-4xl "> Empower your craetivity and bring your VR app ideas to life with our initiative development tools.Get started today and turn your imagination into impressive reality</p>
      {/* button  */}
      <div className="flex gap-6 mt-8">
        <button className="text-white px-6 py-3 font-medium bg-gradient-to-r from-orange-500 to bg-orange-800 rounded-md hover:scale-105 transition  duration-300">start for free</button>
        <button className="text-white px-6 py-3 font-medium border rounded-md hover:scale-105 transition  duration-300">Documentation</button>
      </div>
      {/* vedion section  */}
      <div className="flex  mt-14 justify-center gap-6 "> 
        <video src={video1} autoPlay loop muted className="w-1/2 rounded-md border border-orange-700 shadow shadow-orange-400"></video>
        <video src={video2} autoPlay loop muted className="w-1/2 rounded-md border border-orange-700 shadow shadow-orange-400"></video>
      </div>
    </div>
    
  );
};
