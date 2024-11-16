import React from 'react';
import uoftLogo from '../../assets/uoft.png';
import ubcLogo from '../../assets/ubc.png';
import totaleto from '../../assets/totaleto.png';

const Partners = () => (
  <section className="relative py-40 bg-black">
    {/* Background Color */}
    <div className="absolute inset-0 w-full h-full bg-black z-0"></div>

    {/* Partner Section Content */}
    <div className="relative z-10 text-center mb-8">
      <h2 className="text-3xl font-bold text-white">Our Partners</h2>
      <p className="text-gray-200 mt-2">
        We collaborate with industry leaders and organizations.
      </p>
    </div>

    {/* Partner Logos */}
    <div className="relative z-10 flex justify-center space-x-6">
      <div className="w-24 h-24">
        <img
          src={uoftLogo}
          alt="University of Toronto"
          className="w-full h-full object-contain rounded-full"
        />
      </div>
      <div className="w-48 h-48">
        <img
          src={totaleto}
          alt="Total ETO"
          className="w-full h-full object-contain rounded-full"
        />
      </div>
      <div className="w-24 h-24">
        <img
          src={ubcLogo}
          alt="University of British Columbia"
          className="w-full h-full object-contain rounded-full"
        />
      </div>
    </div>
  </section>
);

export default Partners;
