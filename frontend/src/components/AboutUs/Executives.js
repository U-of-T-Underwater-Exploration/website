import { useEffect, useContext } from "react";
import TeamMember from "./TeamMember";
import Loader from "../Loader";
import GeneralContext from "../../context/GeneralContext";

function Executives() {
  const { fetchExecutives, executives } = useContext(GeneralContext);

  useEffect(() => {
    fetchExecutives();
    //eslint-disable-next-line
  }, []);

  return (
    <section className="relative min-h-[400px] mt-40 h-auto flex flex-col items-center justify-center py-20 text-white text-center">
      <h2 className="text-4xl font-bold text-shadow-lg text-blue-400 mb-20">
        Executives
      </h2>

      <div className="w-full flex flex-wrap justify-center align-center">
        {executives?.length ? (
          executives?.map((member, i) => (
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

export default Executives;
