import React from "react";

const Mission = () => (
  <section className="relative py-40">
    {/* Background Color */}
    <div className="absolute inset-0 w-full h-full bg-gray-900 z-0"></div>

    {/* Content */}
    <div className="flex flex-wrap items-center justify-between mx-auto max-w-screen-xl	">
      <div className="images relative z-10">
        <div className="h-60 w-80 border border-4 text-white flex align-center justify-center border-solid border-sky-500 rounded-md">
          STOCK IMAGE
        </div>
      </div>
      <div className="relative z-10 max-w-xl text-right">
        <h2 className="text-3xl font-bold text-shadow-lg text-white">
          Our Mission
        </h2>
        <p className="text-gray-200 mt-4 text-shadow-sm">
          Lorem Ipsum is simply dummy text of the printing and typesetting
          industry. Lorem Ipsum has been the industry's standard dummy text ever
          since the 1500s, when an unknown printer took a galley of type and
          scrambled it to make a type specimen book.
        </p>
        {/* Add more content as needed */}
      </div>
    </div>
  </section>
);

export default Mission;
