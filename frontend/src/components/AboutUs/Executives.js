import { useState, useEffect } from "react";
import TeamMember from "./TeamMember";
import config from "../../config";
import Loader from "../Loader";

function Executives() {
  const [teamMembers, setTeamMembers] = useState([]);
  const [loading, setLoading] = useState(true); // To track the loading state
  const [error, setError] = useState(false); // To track any error

  useEffect(() => {
    const fetchMembers = async () => {
      try {
        const response = await fetch(config.API_URL + "/executives");
        if (!response.ok) {
          throw new Error("Failed to fetch team members");
        }
        const data = await response.json();
        setTeamMembers(data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching team member data:", error);
        setError(true);
        setLoading(false);
      }
    };

    fetchMembers();
  }, []);

  return (
    <section className="relative min-h-[400px] mt-40 h-auto flex flex-col items-center justify-center py-20 text-white text-center">
      <h2 className="text-4xl font-bold text-shadow-lg text-blue-400 mb-20">
        Executives
      </h2>

      {/* Loading indicator */}
      {loading && !error && <Loader />}

      {/* Error message */}
      {error && (
        <div className="text-xl text-red-500">Failed to load executives.</div>
      )}

      <div className="w-full flex flex-wrap justify-center align-center">
        {/* Render empty cards if no team members or loading state */}
        {teamMembers.length === 0 && !loading && !error ? (
          <>
            {[...Array(4)].map((_, i) => (
              <div
                key={i}
                className="p-4 m-4 border border-gray-300 rounded-lg w-64 h-80 flex flex-col items-center justify-center"
              >
                <div className="w-32 h-32 bg-gray-300 rounded-full mb-4"></div>
                <div className="w-32 h-6 bg-gray-300 mb-2"></div>
                <div className="w-32 h-6 bg-gray-300"></div>
              </div>
            ))}
          </>
        ) : (
          teamMembers.map((member, i) => (
            <TeamMember
              key={i}
              name={member.name}
              role={member.role}
              imageLink={member.picture_url}
              linkedIn={member.linkedin_url}
            />
          ))
        )}
      </div>
    </section>
  );
}

export default Executives;
