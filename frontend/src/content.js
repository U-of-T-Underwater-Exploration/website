// All site copy lives here so it can be edited without touching layout code.
// Sources: UTUX Sponsorship Package (2026), one-page sponsorship sheet, Fall 2026 Newsletter.
// Images: set `image` to an imported file; `null` shows a "Photo coming soon" placeholder.

import vehicleBasin from "./assets/photos/vehicle-basin.webp";
import teamGroup from "./assets/photos/team-group.webp";
import gullAerial from "./assets/photos/gull-lake-aerial.webp";
import gullBoat from "./assets/photos/gull-lake-boat.webp";
import divElectrical from "./assets/photos/div-electrical.webp";
import divSoftware from "./assets/photos/div-software.webp";
import divMechanical from "./assets/photos/div-mechanical.webp";
import eventBeachhead from "./assets/photos/event-beachhead.webp";
import eventCleanup from "./assets/photos/event-cleanup.webp";
import eventOnboarding from "./assets/photos/event-onboarding.webp";
import underwater from "./assets/photos/underwater-texture.webp";
import newsletterFall2026 from "./assets/photos/newsletter-fall-2026-cover.webp";

import kanaan from "./assets/team/kanaan-jabi.webp";
import angelique from "./assets/team/angelique-liao.webp";
import sehreen from "./assets/team/sehreen-basara.webp";
import james from "./assets/team/james-jiang.webp";
import tawfiq from "./assets/team/tawfiq-shnoudeh.webp";
import boya from "./assets/team/boya-zhang.webp";
import curtis from "./assets/team/curtis-ho.webp";
import kevin from "./assets/team/kevin-zhu.webp";

import totaleto from "./assets/sponsors/totaleto.png";
import rlx from "./assets/sponsors/rlx.png";
import civmin from "./assets/sponsors/civmin-white.png";
import uoft from "./assets/uoft.png";

export const photos = { vehicleBasin, teamGroup, gullAerial, gullBoat, underwater };

export const hero = {
  title: "Underwater drones, built by U of T students.",
  body: "UTUX is developing an affordable, highly customizable Drone-as-a-Service underwater vehicle. Swap its payloads to fit the job, and run several missions in a single deployment.",
  image: vehicleBasin,
  imageAlt: "A UTUX member lowering the team's underwater vehicle into the water at the Peter Street Basin",
};

export const intro = {
  title: "What is UTUX?",
  quote: {
    text: "We know more about the surface of the Moon and Mars than we do about the deep sea floor.",
    by: "Paul V. R. Snelgrove",
  },
  paragraphs: [
    "University of Toronto Underwater Exploration is an officially recognized U of T design team dedicated to all that happens beneath the surface. Using unmanned underwater vehicles (UUVs), we aim to reach places piloted craft can't.",
    "Our modular vehicle supports rapid payload swapping, so one drone can adapt to diverse use cases and carry out multi-objective missions in one deployment.",
  ],
  facts: [
    { value: "200+", label: "student engineers" },
    { value: "4", label: "technical divisions" },
    { value: "1", label: "vehicle, many swappable payloads" },
  ],
  image: teamGroup,
  imageAlt: "The UTUX team, about forty members, posing together",
};

export const whyUtux = {
  title: "A fraction of the cost of a commercial AUV",
  commercial: { value: "$80k+", label: "for a commercial AUV that does one job" },
  ours: {
    value: "Low-cost",
    label: "reusable, multi-tasking and built to take new payloads",
  },
  body: "Partnering with UTUX funds those goals while connecting your organization directly with top U of T engineering talent.",
};

export const gullLake = {
  title: "Gull Lake: our current project",
  context: [
    "The Department of Civil & Mineral Engineering runs an educational camp near Gull Lake, 180 km from downtown Toronto. It hosts fieldwork courses where professors and students collect local samples and study environmental and lake parameters.",
    "The department is interested in data that can only be collected by a submersible.",
  ],
  deliverable:
    "In partnership, UTUX designs and deploys an unmanned underwater vehicle for multi-depth data and sample collection. Our ground station takes in live telemetry and turns it into a real-time map.",
  measures: [
    "Dissolved oxygen",
    "Water flow",
    "Temperature across depths",
    "Water samples at depth",
    "Live telemetry to shore",
    "Real-time parameter map",
  ],
  phases: [
    { name: "Design & research" },
    { name: "Build & manufacture" },
    { name: "Test & refine" },
    { name: "Field test at Gull Lake" },
  ],
  // Index into `phases` (0-based) of the phase the team is in right now. TODO: confirm.
  currentPhase: 2,
  images: [
    { src: gullAerial, alt: "Aerial view of the Gull Lake camp surrounded by forest" },
    { src: gullBoat, alt: "A pontoon boat with students crossing Gull Lake" },
  ],
};

// `now` and `next` come from the Fall 2026 newsletter.
export const divisions = [
  {
    key: "electronics",
    name: "Electronics & Sensor Integration",
    body: "Power distribution, custom PCB design and wiring of the vehicle, plus sensor testing and hardware debugging.",
    now: "Refining a fast-reacting circuit protection system for reliability in extreme underwater conditions.",
    next: "Integrating sensor systems for the add-on architecture, such as the Doppler Velocity Log (DVL).",
    image: divElectrical,
  },
  {
    key: "software",
    name: "Software & Control",
    body: "Control systems built on ROS2 and BlueOS: sensor interfacing, thruster control, odometry, stabilization and navigation logic for autonomy.",
    now: "Processing DVL data for underwater flow analysis and advancing adaptive control.",
    next: "Combining a dynamic lake model with live environmental data in one operational map.",
    image: divSoftware,
  },
  {
    key: "survey",
    name: "Survey & Research",
    body: "Environmental research, lake-health assessment and waterway mapping from data samples. Survey brings the vehicle into the real world through live field testing.",
    now: "Putting theory into practice at locations like Gull Lake, with data collection and model calibration.",
    next: "Research alongside professionals, and a wider range of testing locations.",
    image: gullAerial,
  },
  {
    key: "mechanical",
    name: "Mechanical & Simulation",
    body: "The vehicle's structure from CAD to deployment, with finite element analysis and computational fluid dynamics along the way.",
    now: "Expanding the vehicle's diving depth limit and supporting precise water sample collection.",
    next: "In-water payload mechanisms for the plug-and-play add-on architecture.",
    image: divMechanical,
  },
];

// Events sort themselves: anything whose `date` has passed moves to "Recent".
// `date` is YYYY-MM-DD (or YYYY-MM for a month); `ongoing` events always show as upcoming.
export const events = [
  {
    name: "Toronto International Boat Show",
    when: "January 2027",
    date: "2027-01",
    body: "Canada's largest boating exhibition. We'll be connecting with marine industry professionals and looking for partnerships in marine technology.",
    image: null,
  },
  {
    name: "Peter Street Basin Cleanup",
    when: "Weekly",
    ongoing: true,
    body: "Regular waterfront cleanups alongside Prof. Steve Mann, the Mersivity Club and local volunteers, keeping Toronto's waterfront clean and building community ties.",
    image: eventCleanup,
  },
  {
    name: "Mersivity Symposium",
    when: "December 9, 2026",
    date: "2026-12-09",
    body: "Showcasing our projects to U of T and MIT professors and researchers, and exploring future collaborations.",
    image: null,
  },
  {
    name: "Beachhead Symposium",
    when: "September 19, 2026",
    date: "2026-09-19",
    body: "At Woodbine Beach, we presented our missions to Toronto City Council representatives and leaders in AI-powered water safety and technology.",
    image: eventBeachhead,
  },
  {
    name: "New member onboarding",
    when: "September 2026",
    date: "2026-09",
    body: "We kicked off the academic year by welcoming new members from all years and disciplines.",
    image: eventOnboarding,
  },
];
export const eventsNote =
  "We keep getting invitations to industry and networking events, so expect more to be added.";

export const descent = {
  title: "Where we're headed",
  body: "Gull Lake is the first step in exploring underwater behaviour and delivering valuable samples and measurements to researchers at U of T. Alongside it, we're working toward:",
  stops: [
    {
      depth: "1",
      name: "Full autonomy",
      body: "Fully autonomous capabilities for continuous exploration, potentially paired with a recharging dock to cut manual maintenance and operating overhead.",
    },
    {
      depth: "2",
      name: "An end-to-end service",
      body: "Real-time dynamic environmental modelling and actionable analysis, delivered as a complete service.",
    },
    {
      depth: "3",
      name: "Partner payloads",
      body: "Expanding our plug-and-play architecture to support partner-driven payloads and custom integrations for real-world and industrial applications.",
    },
  ],
};

// The sponsors shown on the site. Add `website` to make a logo a link; rank Gold/Silver/Bronze groups them.
// A sponsor with no logo_url is shown as its name.
export const fallbackSponsors = [
  { name: "TotalETO", rank: "Sponsor", logo_url: totaleto, website: "" },
  { name: "RLX Solutions", rank: "Sponsor", logo_url: rlx, website: "https://rlxsolutions.com/" },
];
export const uoftLogo = uoft;

// Always shown under "University partner", whatever the sponsors API returns.
export const universityPartner = {
  name: "University of Toronto Department of Civil & Mineral Engineering",
  rank: "Partner",
  logo_url: civmin,
  website: "https://www.civmin.utoronto.ca/",
};

export const sponsorship = {
  title: "Partner with UTUX",
  body: "We're seeking both financial support and resource contributions. Funds go to the software and materials we need to upgrade and manufacture our vehicles.",
  tiers: [
    { name: "Bronze", amount: "$500", color: "#D99A6C" },
    { name: "Silver", amount: "$1,000", color: "#C9CED3" },
    { name: "Gold", amount: "$2,500", color: "#F5B841" },
  ],
  // [perk, bronze, silver, gold] — from the 2026 package
  perks: [
    ["Recognition on our website", true, true, true],
    ["Invitations to team events", true, true, true],
    ["Sponsor-exclusive newsletter", true, true, true],
    ["Access to our team resume package", true, true, true],
    ["Social media presence", false, true, true],
    ["Your logo on team T-shirts", false, false, true],
  ],
  partners: {
    title: "Beyond funding: development partners",
    body: "We offer co-developed missions, and we'll build your technical requirements and sensor payloads into our field runs. Contact the team to talk about a customized collaboration.",
  },
};

// Team leads on the About page. Headshots are 4:5, edited to match (light studio background).
// To add someone: drop a 640x800 photo in src/assets/team/ and add an entry; `photo: null` shows a placeholder.
export const team = [
  {
    group: "Leadership",
    people: [
      { name: "Kanaan Jabi", role: "Executive Director", photo: kanaan, linkedin: "https://www.linkedin.com/in/kanaan-jabi/" },
      { name: "Angelique Liao", role: "Technical Director", photo: angelique, linkedin: "https://www.linkedin.com/in/yuying-angelique-liao/" },
      { name: "Kevin Zhu", role: "Business Development Director", photo: kevin, linkedin: "https://www.linkedin.com/in/kevin-zhu-339437285/" },
      { name: "Sehreen Basara", role: "Finance Director", photo: sehreen, linkedin: "https://www.linkedin.com/in/sehreen-basara/" },
    ],
  },
  {
    group: "Division leads",
    people: [
      { name: "James Jiang", role: "Electrical Lead", photo: james, linkedin: "https://www.linkedin.com/in/mingshi-jiang-745394326/" },
      { name: "Tawfiq Shnoudeh", role: "Electrical Lead", photo: tawfiq, linkedin: "https://www.linkedin.com/in/tawfiqshnoudeh/" },
      { name: "Boya Zhang", role: "Software Lead", photo: boya, linkedin: "https://www.linkedin.com/in/boya-zhang-erhu666/" },
      { name: "Curtis Ho", role: "Mechanical Lead", photo: curtis, linkedin: "https://www.linkedin.com/in/curtis-ho/" },
    ],
  },
];

export const about = {
  title: "About UTUX",
  body: [
    "University of Toronto Underwater Exploration is a growing design team dedicated to all that happens beneath the surface. We design and build unmanned underwater vehicles that reach places piloted craft can't.",
    "We're 200+ students from all years and disciplines, organized into four technical divisions that take our vehicle from CAD to field deployment.",
  ],
  teamPhoto: teamGroup,
  teamPhotoAlt: "The UTUX team posing together",
  join: {
    title: "Want to join?",
    body: "We welcome members from all years and disciplines. Follow us on Instagram for recruitment announcements, or send us a message.",
  },
};

// Newsletter issues, newest first. To publish a new issue:
//   1. Put the PDF in public/newsletters/ (keep it under ~10 MB so it loads quickly).
//   2. Optionally add a cover image (an image of page 1) to src/assets/photos/ and import it above.
//   3. Add an entry at the TOP of this list. The newest issue is shown first.
export const newsletters = [
  {
    id: "fall-2026",
    title: "Fall 2026",
    file: "/newsletters/utux-newsletter-fall-2026.pdf",
    cover: newsletterFall2026,
    summary: "Who we are, meet the divisions, recent events and what's next.",
  },
];
