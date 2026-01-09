import React from "react";
import MMC from '../assets/mmc.png'
import QSK from '../assets/qsk.png'
import Zero from '../assets/Zero.png'

// --- Sub-component: ProjectCard ---
const ProjectCard = ({ image, title, description, link }) => {
  return (
    <article className="max-w-sm bg-gray-900 border border-gray-800 rounded-xl overflow-hidden shadow-lg transition-all hover:shadow-purple-500/20">
      <figure className="group relative overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
        />
        {/* Overlay */}
        <a
          href={link}
          target="_blank"
          rel="noopener noreferrer"
          className="absolute inset-0 flex items-center justify-center bg-purple-900/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        >
          <button className="bg-white font-semibold text-black py-2 px-6 rounded-full shadow-lg hover:bg-green-600 hover:text-white transition-colors">
            Live Preview
          </button>
        </a>
      </figure>

      <div className="p-5">
        <header>
          <h3 className="text-white font-bold text-xl mb-2">{title}</h3>
        </header>
        <p className="text-gray-400 text-sm leading-relaxed">
          {description}
        </p>
      </div>
    </article>
  );
};

// --- Main Component ---
export default function Projects() {
  // Moved the data inside the component or you can move it to a separate file
  const listProjects = [
    {
      image: MMC,
      title: "Consultancy Website",
      description: "A professional landing page for consultancy services built with React.",
      link: "https://mmcafrica.com/",
    },
    {
      image: QSK,
      title: "Membership Platform",
      description: "Full-featured shopping experience with secure checkout and API integration.",
      link: "https://qualitysocietyofkenya.org/",
    },
    {
      image: Zero,
      title: "Carbon Tracking Application",
      description: "Interactive dashboard tracking real-time analytics and user metrics.",
      link: "https://carbon-footprint-3.onrender.com/home",
    },
  ];

  return (
    <main id="projects" className="p-8 bg-black min-h-screen">
      {/* Header Section */}
      <section data-aos="fade-up" data-aos-delay="300">
        <header className="text-center max-w-2xl mx-auto">
          <h1 className="text-3xl text-white sm:text-5xl font-extrabold mb-6">
            My <span className="text-orange-600">Projects</span>
          </h1>
          <p className="text-gray-400 mt-2 sm:mt-4 text-sm sm:text-lg">
            A showcase of my recent work, ranging from web applications to 
            interactive UI designs.
          </p>
        </header>
      </section>

      {/* Grid Section */}
      <section
        data-aos="fade-up"
        data-aos-delay="500"
        className="flex flex-wrap gap-8 justify-center mt-12"
      >
        {listProjects.map((project, index) => (
          <ProjectCard
            key={index}
            image={project.image}
            title={project.title}
            description={project.description}
            link={project.link}
          />
        ))}
      </section>
    </main>
  );
}