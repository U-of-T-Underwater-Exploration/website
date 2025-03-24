import React from "react";
import { LazyLoadImage } from "react-lazy-load-image-component";

import { FaUser } from "react-icons/fa6";
import { Link } from "react-router-dom";

function TeamMember({ name, role, imageLink, linkedIn }) {
  return (
    <Link rel="noreferrer" target="_blank" to={linkedIn}>
      <div className="h-[300px] w-[230px] bg-[#1a253d] relative rounded-xl animate-fadeIn shadow-lg overflow-hidden cursor-pointer hover:shadow-2xl hover:-translate-y-1 transition-all m-3 border border-[#182238]">
        <div className="w-full h-full">
          {imageLink ? (
            <LazyLoadImage
              effect="opacity"
              className="w-full"
              alt={name}
              src={imageLink}
              visibleByDefault={true}
            />
          ) : (
            <div className="flex items-center justify-center w-full h-[200px]">
              <FaUser className="text-5xl text-gray-500" />
            </div>
          )}
        </div>
        <div className=" text-gray-300 text-left ml-4 absolute bottom-5 z-10">
          <div className="font-bold text-2xl">{name}</div>
          <div className="text-gray-400 text-sm pr-1">{role}</div>
        </div>
        <div className="h-[200px] w-full absolute bottom-0 bg-gradient-to-t from-gray-950 to-transparent"></div>
      </div>
    </Link>
  );
}

export default TeamMember;
