import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import uoftLogo from '../assets/uoft.png';
import ubcLogo from '../assets/ubc.png';
import card1 from '../assets/card1.png';
import card2 from '../assets/card2.png';
import card3 from '../assets/card3.png';
import totaleto from '../assets/totaleto.png';

const Home = () => (
  <div className="relative min-h-screen overflow-hidden">
    {/* Header */}
    <Header />
   
    {/* Overlay for Home Page Content */}
    <div className="relative z-10 text-white min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center">
        {/* Background Video for Hero Section */}
        <div className="absolute inset-0 w-full h-full overflow-hidden z-0">
          <iframe
            id="background-video"
            className="w-full h-full object-cover pointer-events-none"
            src="https://www.youtube.com/embed/AgpWX18dby4?autoplay=1&controls=0&mute=1&rel=0"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media;"
            referrerPolicy="strict-origin-when-cross-origin"
            style={{ transform: 'scale(3.18)' }}
            title="UTUX Hero Background Video"
          ></iframe>
        </div>

        {/* Semi-Transparent Overlay */}
        <div className="absolute inset-0 w-full h-full bg-black opacity-50 z-1"></div>

        <div className="relative z-10 text-center px-4">
          <h1 className="text-5xl font-bold tracking-tight text-shadow-lg">
            University of Toronto Underwater Exploration
          </h1>
          <p className="mt-4 text-xl text-shadow-sm">Innovation Below The Surface 🔬🐳</p>
          <p className="mt-2 text-lg text-shadow-sm">
            Student-led, research-focused, and dedicated to hands-on engineering and design.
          </p>
        </div>
      </section>

      {/* Our Partners Section */}
      <section className="relative py-40">
        {/* Background Video for Our Partners Section */}
        <div className="absolute inset-0 w-full h-full overflow-hidden z-0">
          <iframe
            id="partners-background-video"
            className="w-full h-[150%] object-cover pointer-events-none"
            src="https://www.youtube.com/embed/EF8C4v7JIbA?start=10&autoplay=1&controls=0&mute=1&rel=0"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media;"
            referrerPolicy="strict-origin-when-cross-origin"
            style={{ transform: 'scale(3.18)' }}
            title="UTUX Partners Background Video"
          ></iframe>
        </div>

        {/* Semi-Transparent Overlay */}
        <div className="absolute inset-0 w-full h-full bg-black opacity-50 z-1"></div>

        {/* Partner Section Content */}
        <div className="relative z-10 text-center mb-8">
          <h2 className="text-3xl font-bold">Our Partners</h2>
          <p className="text-gray-200 mt-2">
            We collaborate with industry leaders and organizations.
          </p>
        </div>
        <div className="relative z-10 flex justify-center space-x-6">
          {/* Partner Logos */}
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
{/* Mission Section */}
<section className="relative py-40">
  {/* Background Video for Mission Section */}
  <div className="absolute inset-0 w-full h-full overflow-hidden z-0">
    <iframe
      id="mission-background-video"
      className="w-full h-full object-cover pointer-events-none"
      src="https://www.youtube.com/embed/AgpWX18dby4?start=11180&autoplay=1&controls=0&mute=1&rel=0"
      frameBorder="0"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media;"
      referrerPolicy="strict-origin-when-cross-origin"
      style={{ transform: 'scale(3.18)' }}
      title="UTUX Mission Background Video"
    ></iframe>
  </div>

  {/* Semi-Transparent Overlay */}
  <div className="absolute inset-0 w-full h-full bg-black opacity-30 z-1"></div>

  {/* Mission Section Content */}
  <div className="relative z-10 max-w-4xl mx-auto text-center">
    <h2 className="text-3xl font-bold text-shadow-lg">Our Mission</h2>
    <p className="text-gray-200 mt-4 text-shadow-sm">
      At UTUX, we believe in pushing the boundaries of underwater exploration. Our mission is
      to foster innovation and discovery by combining the talents of engineering students,
      research enthusiasts, and design experts. We aim to create cutting-edge technologies
      and methodologies that allow us to better understand, navigate, and utilize underwater
      environments.
    </p>
    <p className="text-gray-200 mt-4 text-shadow-sm">
      As a student-led initiative, we focus on hands-on learning and collaborative research to
      tackle some of the most pressing challenges in underwater technology. From improving
      remotely operated vehicles (ROVs) to developing sustainable solutions for oceanographic
      studies, we aim to contribute meaningfully to the global conversation about preserving
      and exploring marine ecosystems.
    </p>
    <p className="text-gray-200 mt-4 text-shadow-sm">
      Through strategic partnerships and an interdisciplinary approach, we strive to equip the
      next generation of engineers and scientists with the tools and knowledge needed to make
      impactful contributions to underwater exploration. At UTUX, we dream big, dive deep, and
      design solutions for a better, more sustainable future beneath the waves.
    </p>
  </div>
</section>

{/* What We Do Section */}
<section className="relative py-40 text-white">
  {/* Background Video for What We Do Section */}
  <div className="absolute inset-0 w-full h-full overflow-hidden z-0">
    <iframe
      id="what-we-do-background-video"
      className="w-full h-full object-cover pointer-events-none"
      src="https://www.youtube.com/embed/AgpWX18dby4?start=24300&autoplay=1&controls=0&mute=1&rel=0"
      frameBorder="0"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media;"
      referrerPolicy="strict-origin-when-cross-origin"
      style={{ transform: 'scale(3.18)' }}
      title="UTUX What We Do Background Video"
    ></iframe>
  </div>

  {/* Semi-Transparent Overlay */}
  <div className="absolute inset-0 w-full h-full bg-black opacity-50 z-1"></div>

  {/* What We Do Section Content */}
  <div className="relative z-10 max-w-6xl mx-auto text-center">
    <h2 className="text-3xl font-bold text-shadow-lg mb-6">What We Do</h2>
    <p className="text-gray-300 mb-8 text-shadow-sm">
      At UTUX, we combine innovation and collaboration to tackle underwater exploration
      challenges. Here's how we do it.
    </p>
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
      {/* Card 1 */}
      <div className="p-6 bg-black bg-opacity-50 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300">
        <img
          src={card1}
          alt="Research"
          className="w-full h-40 object-contain mb-4"
        />
        <h3 className="text-xl font-semibold mb-2 text-shadow-sm">Research & Development</h3>
        <p className="text-gray-300 text-shadow-sm">
          We design and develop innovative underwater technologies, pushing the boundaries of
          what’s possible.
        </p>
      </div>

      {/* Card 2 */}
      <div className="p-6 bg-black bg-opacity-50 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300">
        <img
          src={card2}
          alt="Education"
          className="w-full h-40 object-contain mb-4"
        />
        <h3 className="text-xl font-semibold mb-2 text-shadow-sm">Hands-On Learning</h3>
        <p className="text-gray-300 text-shadow-sm">
          Through workshops and projects, students gain practical experience in engineering
          and design.
        </p>
      </div>

      {/* Card 3 */}
      <div className="p-6 bg-black bg-opacity-50 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300">
        <img
          src={card3}
          alt="Community"
          className="w-full h-40 object-contain mb-4"
        />
        <h3 className="text-xl font-semibold mb-2 text-shadow-sm">Collaboration</h3>
        <p className="text-gray-300 text-shadow-sm">
          Partnering with industry leaders and academic institutions to drive impactful
          innovation.
        </p>
      </div>
    </div>
  </div>
</section>


      {/* Footer */}
      <Footer />
    </div>
  </div>
);

export default Home;

/* Inline CSS for Video Scaling Adjustments */
<style>
  {`
    #background-video {
      transform: scale(3.18);
    }

    @media (min-width: 768px) {
      #background-video {
        transform: scale(2.0);
      }
    }
  `}
</style>
