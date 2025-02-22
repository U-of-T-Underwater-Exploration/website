import React, { useState, useEffect } from "react";
import config from "../../config";

function OurSponsors() {
  const [sponsors, setSponsors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const fetchSponsors = async () => {
    try {
      const response = await fetch(config.API_URL + "/sponsors");
      if (!response.ok) {
        throw new Error("Failed to fetch sponsors");
      }
      const data = await response.json();
      setSponsors(data);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching sponsor data:", error);
      setError(true);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSponsors();
  }, []);

  if (loading) {
    return (
      <section className="relative min-h-[400px] max-w-[1200px] m-auto mt-[150px] h-auto flex flex-col items-center justify-center py-10 text-white text-center">
        <h2 className="text-4xl font-extrabold text-blue-400 text-shadow-lg mb-3">
          Our Sponsors
        </h2>
        <p className="text-gray-300">
          Our student club designs automated submarines, but innovation requires
          resources. Sponsors provide funding, materials, and expertise, enabling
          us to build, test, and compete. In return, they gain brand exposure and
          support future engineers. With sponsorship, we push the limits of
          autonomous marine technology.
        </p>
        <div className="text-white mt-5">Loading Sponsors...</div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="relative min-h-[400px] max-w-[1200px] m-auto mt-[150px] h-auto flex flex-col items-center justify-center py-10 text-white text-center">
        <h2 className="text-4xl font-extrabold text-blue-400 text-shadow-lg mb-3">
          Our Sponsors
        </h2>
        <p className="text-gray-300">
          Our student club designs automated submarines, but innovation requires
          resources. Sponsors provide funding, materials, and expertise, enabling
          us to build, test, and compete. In return, they gain brand exposure and
          support future engineers. With sponsorship, we push the limits of
          autonomous marine technology.
        </p>
        <div className="text-white mt-5">
          There was an error loading the sponsors.
        </div>
      </section>
    );
  }

  const sponsorsByRank = sponsors.reduce((acc, sponsor) => {
    if (!acc[sponsor.rank]) {
      acc[sponsor.rank] = [];
    }
    acc[sponsor.rank].push(sponsor);
    return acc;
  }, {});

  return (
    <section className="relative min-h-[400px] max-w-[1200px] m-auto mt-[150px] h-auto flex flex-col items-center justify-center py-10 text-white text-center">
      <h2 className="text-4xl font-extrabold text-blue-400 text-shadow-lg mb-3">
        Our Sponsors
      </h2>
      <p className="text-gray-300">
        Our student club designs automated submarines, but innovation requires
        resources. Sponsors provide funding, materials, and expertise, enabling
        us to build, test, and compete. In return, they gain brand exposure and
        support future engineers. With sponsorship, we push the limits of
        autonomous marine technology.
      </p>

      {/* Gold Sponsors */}
      <div className="m-20">
        <h3 className="text-3xl font-bold text-shadow-lg mb-5">Gold Sponsors</h3>
        <div className="flex items-center justify-center flex-wrap">
          {sponsorsByRank["Gold"]?.map((sponsor) => (
            <div key={sponsor.name} className="m-5 text-center">
              <a href={sponsor.website} target="_blank" rel="noopener noreferrer">
                <img className="w-[200px]" src={sponsor.logo_url} alt={sponsor.name} />
              </a>
            </div>
          ))}
        </div>
      </div>

      {/* Silver Sponsors */}
      <div className="m-20">
        <h3 className="text-3xl font-bold text-shadow-lg mb-5">Silver Sponsors</h3>
        <div className="flex items-center justify-center flex-wrap">
          {sponsorsByRank["Silver"]?.map((sponsor) => (
            <div key={sponsor.name} className="m-5 text-center">
              <a href={sponsor.website} target="_blank" rel="noopener noreferrer">
                <img className="w-[200px]" src={sponsor.logo_url} alt={sponsor.name} />
              </a>
            </div>
          ))}
        </div>
      </div>

      {/* Bronze Sponsors */}
      <div className="m-20">
        <h3 className="text-3xl font-bold text-shadow-lg mb-5">Bronze Sponsors</h3>
        <div className="flex items-center justify-center flex-wrap">
          {sponsorsByRank["Bronze"]?.map((sponsor) => (
            <div key={sponsor.name} className="m-5 text-center">
              <a href={sponsor.website} target="_blank" rel="noopener noreferrer">
                <img className="w-[200px]" src={sponsor.logo_url} alt={sponsor.name} />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default OurSponsors;
