import React, { useEffect, useContext } from "react";
import { LazyLoadImage } from "react-lazy-load-image-component";

import Loader from "../Loader";
import GeneralContext from "../../context/GeneralContext";

function OurSponsors() {
  const { fetchSponsors, sponsors } = useContext(GeneralContext);

  useEffect(() => {
    fetchSponsors();
    //eslint-disable-next-line
  }, []);

  const sponsorsByRank = sponsors?.reduce((acc, sponsor) => {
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
        We are thankful to our sponsors for their generous support and helping
        us navigate our underwater exploration journey!
      </p>

      {sponsors?.length ? (
        <div>
          {/* Gold Sponsors */}
          <div className="m-20">
            <h3 className="text-3xl font-bold text-shadow-lg mb-5 min-w-[300px]">
              Gold Sponsors
            </h3>
            <div className="flex items-center justify-center flex-wrap bg-[#fff6d5] p-3 rounded-xl min-w-full">
              {sponsorsByRank["Gold"]?.map((sponsor) => (
                <div key={sponsor.name} className="m-5 text-center">
                  <a
                    href={sponsor.website}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <LazyLoadImage
                      effect="opacity"
                      className="w-[200px]"
                      src={sponsor.logo_url}
                      alt={sponsor.name}
                    />
                  </a>
                </div>
              ))}
            </div>
          </div>
          {/* Silver Sponsors */}
          <div className="m-20">
            <h3 className="text-3xl font-bold text-shadow-lg mb-5 min-w-[300px]">
              Silver Sponsors
            </h3>
            <div className="flex items-center justify-center flex-wrap bg-[#f1f1f1] p-3 rounded-xl min-w-full">
              {sponsorsByRank["Silver"]?.map((sponsor) => (
                <div key={sponsor.name} className="m-5 text-center">
                  <a
                    href={sponsor.website}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <LazyLoadImage
                      effect="opacity"
                      className="w-[200px]"
                      src={sponsor.logo_url}
                      alt={sponsor.name}
                    />
                  </a>
                </div>
              ))}
            </div>
          </div>
          {/* Bronze Sponsors */}
          <div className="m-20">
            <h3 className="text-3xl font-bold text-shadow-lg mb-5 min-w-[300px]">
              Bronze Sponsors
            </h3>
            <div className="flex items-center justify-center flex-wrap bg-[#efd7ac] p-3 rounded-xl min-w-full">
              {sponsorsByRank["Bronze"]?.map((sponsor) => (
                <div key={sponsor.name} className="m-5 text-center">
                  <a
                    href={sponsor.website}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <LazyLoadImage
                      effect="opacity"
                      className="w-[200px]"
                      src={sponsor.logo_url}
                      alt={sponsor.name}
                    />
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <Loader className={"mt-6"} />
      )}
    </section>
  );
}

export default OurSponsors;
