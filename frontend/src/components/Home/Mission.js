import React from "react";
import { LazyLoadImage } from "react-lazy-load-image-component";

import ourMissionImg from "../../assets/ourmission.webp";

const Mission = () => (
  <section className="relative py-20 my-20 bg-gray-900">
    {/* Content Wrapper */}
    <div className="container max-w-[1400px] mx-auto flex flex-wrap items-center justify-between">
      {/* Text Section */}
      <div className="w-full max-w-[700px] text-center md:text-left">
        <h2 className="text-2xl md:text-3xl font-bold text-white">
          Our Mission
        </h2>
        <p className="mt-4 text-gray-200">
          Lorem Ipsum is simply dummy text of the printing and typesetting
          industry. Lorem Ipsum has been the industry's standard dummy text ever
          since the 1500s, when an unknown printer took a galley of type and
          scrambled it to make a type specimen book.
        </p>
      </div>

      {/* Image Section */}
      <div className="w-full max-w-[400px] flex justify-center items-center">
        <LazyLoadImage
          effect="opacity"
          style={{ borderColor: "#1a202c" }}
          className="h-full w-full min-h-[250px] rounded-md"
          src={ourMissionImg}
          visibleByDefault={true}
          alt="Our Mission"
        ></LazyLoadImage>
      </div>
    </div>
  </section>
);

export default Mission;
