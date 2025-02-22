import React from "react";

function CurrentProject() {
  return (
    <section className="relative min-h-[400px]  h-auto flex flex-col items-center justify-center py-20 text-white text-center">
      <h2 className="text-4xl font-extrabold text-blue-400 text-shadow-lg mb-20">
        Future Project
      </h2>

      <div className="container mx-auto flex flex-wrap items-center justify-between px-4">
        {/* Image Section */}
        <div className="w-full md:w-1/2 flex justify-center items-center mb-8 md:mb-0">
          <div
            style={{ borderColor: "#1a202c" }}
            className="h-60 w-80 border-4 border-sky-500 text-white font-bold flex items-center justify-center rounded-md"
          >
            STOCK IMAGE
          </div>
        </div>

        {/* Text Section */}
        <div className="w-full md:w-1/2 text-center md:text-right">
          <h2 className="text-2xl md:text-3xl font-bold text-white">
            Our Mission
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
