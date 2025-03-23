import { useContext, useEffect } from "react";
import TeamMember from "./TeamMember";
import Loader from "../Loader";
import GeneralContext from "../../context/GeneralContext";

function OurTeam() {
  const { fetchTeamMembers, teamMembers } = useContext(GeneralContext);

  useEffect(() => {
    fetchTeamMembers();
    //eslint-disable-next-line
  }, []);

  return (
    <section className="relative min-h-[400px] mt-40 h-auto flex flex-col items-center justify-center py-20 text-white text-center">
      <h2 className="text-4xl font-bold text-shadow-lg text-blue-400 mb-20">
        Our Team
      </h2>

      <div className="w-full flex flex-wrap justify-center align-center">
        {teamMembers?.length ? (
          teamMembers?.map((member, i) => (
            <TeamMember
              key={i}
              name={member.name}
              role={member.role}
              imageLink={member.picture_url}
              linkedIn={member.linkedin_url}
            />
          ))
        ) : (
          <Loader />
        )}
      </div>
    </section>
  );
}

export default OurTeam;
