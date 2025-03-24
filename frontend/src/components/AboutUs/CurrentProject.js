import React, { useState } from "react";
import { LazyLoadImage } from "react-lazy-load-image-component";

import exampleImg from "../../assets/currentproject.webp";
import exampleImg2 from "../../assets/currentproject.webp";

import { IoIosArrowForward } from "react-icons/io";

function CurrentProject() {
  const [currentImg, setCurrentImg] = useState(exampleImg);
  const images = [exampleImg, exampleImg2];

  const scrollImg = (goUp) => {
    let index = images.indexOf(currentImg);

    if (goUp) index++;
    else index--;

    if (images[index]) setCurrentImg(images[index]);
    else {
      if (index < 0) index = images.length - 1;
      else index = 0;

      setCurrentImg(images[index]);
    }
  };

  return (
    <section className="relative min-h-[400px]  h-auto flex flex-col items-center justify-center py-20 text-white text-center">
      <h2 className="text-4xl font-extrabold text-blue-400 text-shadow-lg mb-20">
        Current Project
      </h2>

      <div className="container mx-auto flex flex-wrap items-center justify-between px-4">
        {/* Text Section */}
        <div className="w-full md:w-1/2 text-center md:text-left">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-200">
            Autonomous Data Collection at Gull Lake
          </h2>
          <p className="mt-4 text-gray-300">
            The Civil and Mineral Engineering department runs an educational
            camp near Gull Lake, 100 km from Toronto, for 2nd and 3rd-year Civil
            Engineering students. Over four days, they collect and analyze water
            samples. Some data require a submersible, so UTUX is developing an
            autonomous underwater vehicle to assist. It will measure oxygen
            levels, water pressure, current flow, and temperature while
            collecting sediment and water samples.
          </p>
        </div>

        <div className="w-full md:w-1/2 flex justify-center items-center mb-8 md:mb-0 relative">
          <div
            onClick={() => scrollImg(false)}
            className="h-[30px] w-[30px] rounded-full bg-black flex items-center justify-center rotate-180 absolute left-20 cursor-pointer transition-all hover:bg-gray-950"
          >
            <IoIosArrowForward />
          </div>
          <LazyLoadImage
            className="w-full h-full max-w-[500px] rounded-lg select-none"
            src={currentImg}
            effect="opacity"
            alt="Curent Project"
          />
          <div
            onClick={() => scrollImg(true)}
            className="h-[30px] w-[30px] rounded-full bg-black flex items-center justify-center absolute right-20 cursor-pointer transition-all hover:bg-gray-950"
          >
            <IoIosArrowForward />
          </div>
        </div>
      </div>
    </section>
  );
}

export default CurrentProject;
