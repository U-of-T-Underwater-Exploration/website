import React, { useState } from "react";

import exampleImg from "../../assets/currentproject.webp";
import exampleImg2 from "../../assets/currentproject2.webp";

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
      <h2 className="text-3xl font-bold text-shadow-lg mb-20">
        Current Project
      </h2>

      <div className="container mx-auto flex flex-wrap items-center justify-between px-4">
        <div className="w-full md:w-1/2 flex justify-center items-center mb-8 md:mb-0 relative">
          <div
            onClick={() => scrollImg(false)}
            className="h-[30px] w-[30px] rounded-full bg-black flex items-center justify-center rotate-180 absolute left-20 cursor-pointer transition-all hover:bg-gray-950"
          >
            <IoIosArrowForward />
          </div>
          <img
            className="w-full h-full max-w-[500px] rounded-lg select-none"
            src={currentImg}
            alt="Curent Project"
          />
          <div
            onClick={() => scrollImg(true)}
            className="h-[30px] w-[30px] rounded-full bg-black flex items-center justify-center absolute right-20 cursor-pointer transition-all hover:bg-gray-950"
          >
            <IoIosArrowForward />
          </div>
        </div>

        {/* Text Section */}
        <div className="w-full md:w-1/2 text-center md:text-right">
          <h2 className="text-2xl md:text-3xl font-bold text-white">
            Automated Submarines
          </h2>
          <p className="mt-4 text-gray-200">
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. Lorem Ipsum has been the industry's standard dummy text
            ever since the 1500s, when an unknown printer took a galley of type
            and scrambled it to make a type specimen book.
          </p>
        </div>
      </div>
    </section>
  );
}

export default CurrentProject;
