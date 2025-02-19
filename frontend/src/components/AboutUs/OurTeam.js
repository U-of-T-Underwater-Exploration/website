import React from "react";
import TeamMember from "./TeamMember";

function OurTeam() {
  const teamMembers = [
    {
      name: "Team Member",
      role: "member role",
      linkedIn: "https://linkedin.com",
      imageLink:
        "https://i.postimg.cc/VLpMPWww/ac16beb2-e75d-4872-8f6f-00335851fc86.webp",
    },
    {
      name: "Team Member",
      role: "member role",
      linkedIn: "https://linkedin.com",
      imageLink: null,
    },
    {
      name: "Team Member",
      role: "member role",
      linkedIn: "https://linkedin.com",
      imageLink: null,
    },
    {
      name: "Team Member",
      role: "member role",
      linkedIn: "https://linkedin.com",
      imageLink:
        "https://i.postimg.cc/VLpMPWww/ac16beb2-e75d-4872-8f6f-00335851fc86.webp",
    },
    {
      name: "Team Member",
      role: "member role",
      linkedIn: "https://linkedin.com",
      imageLink:
        "https://i.postimg.cc/VLpMPWww/ac16beb2-e75d-4872-8f6f-00335851fc86.webp",
    },
    {
      name: "Team Member",
      role: "member role",
      linkedIn: "https://linkedin.com",
      imageLink: null,
    },
    {
      name: "Team Member",
      role: "member role",
      linkedIn: "https://linkedin.com",
      imageLink:
        "https://i.postimg.cc/VLpMPWww/ac16beb2-e75d-4872-8f6f-00335851fc86.webp",
    },
    {
      name: "Team Member",
      role: "member role",
      linkedIn: "https://linkedin.com",
      imageLink: null,
    },
    {
      name: "Team Member",
      role: "member role",
      linkedIn: "https://linkedin.com",
      imageLink: null,
    },
  ];

  return (
    <section className="relative min-h-[400px] mt-40 h-auto flex flex-col items-center justify-center py-20 text-white text-center">
      <h2 className="text-3xl font-bold text-shadow-lg mb-20">Our Team</h2>

      <div className="w-full flex flex-wrap justify-center align-center">
        {teamMembers.map((member, i) => {
          return (
            <TeamMember
              key={i}
              name={member.name}
              role={member.role}
              imageLink={member.imageLink}
              linkedIn={member.linkedIn}
            />
          );
        })}
      </div>
    </section>
  );
}

export default OurTeam;
