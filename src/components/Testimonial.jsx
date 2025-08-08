import React from "react";
import { testimonials } from "../constants";

export const Testimonial = () => {
  return (
    <div className="mt-20 tracking-wide">
      <h3 className="text-center text-white sm:text-3xl md:text-5xl lg:text-7xl">
        What people are saying
      </h3>
      <div className="flex justify-center flex-wrap px-2 mt-10">
        {testimonials.map((testimonial, index) => {
          return (
            <div
              key={index}
              className="my-2 text-white w-full md:w-1/2 lg:w-1/3 "
            >
              <div className="border border-neutral-700 rounded-lg mx-2 ">
                <div className="px-4">
                  <p className=" mt-8 text-neutral-400 text-base">
                    {" "}
                    {testimonial.text}
                  </p>
                  <div className="flex gap-4 my-4">
                    <div>
                      <img
                        src={testimonial.image}
                        className="h-12 w-12 rounded-full"
                      />
                    </div>
                    <div>
                      <h3>{testimonial.user}</h3>
                      <i>{testimonial.company}</i>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
