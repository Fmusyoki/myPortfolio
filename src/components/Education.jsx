import React from "react";
import Cert1 from "../assets/shujaa.jpg";
import Cert2 from "../assets/aws.png";
import Cert3 from "../assets/alx.png";
import Cert4 from "../assets/dp.jpg";
import Cert5 from "../assets/erm.jpg";
import Cert6 from "../assets/ai.jpg";
import Cert7 from "../assets/cyber.jpg";
import Cert8 from "../assets/cs.jpg";
import Cert9 from "../assets/iso 27400.jpg";
import Cert10 from "../assets/IAC.jpg";
import Cert11 from "../assets/ISO 62443 Lead Implementer.jpg";
import Cert12 from "../assets/ISO 27001.jpg";


// --- Sub-component: CertificationCard ---
const CertificationCard = ({ image, title, issuer, date, link }) => {
  return (
    <article id="education" className="max-w-sm bg-gray-900 border border-gray-800 rounded-xl overflow-hidden shadow-lg transition-all hover:shadow-purple-500/20">
      <figure className="group relative overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
        />
        {/* Overlay matches the purple theme from your hero section */}
        <a
          href={link}
          target="_blank"
          rel="noopener noreferrer"
          className="absolute inset-0 flex items-center justify-center bg-purple-900/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        >
          <button className="bg-white font-semibold text-black py-2 px-6 rounded-full shadow-lg hover:bg-[#07d700] hover:text-white transition-colors">
            View Certificate
          </button>
        </a>
      </figure>

      <div className="p-5">
        <header>
          <h3 className="text-white font-bold text-xl mb-1">{title}</h3>
          <p className="text-[#c744ec] font-medium text-sm mb-3">{issuer}</p>
        </header>
        <p className="text-gray-400 text-xs uppercase tracking-widest">
          Issued: {date}
        </p>
      </div>
    </article>
  );
};

// --- Main Component ---
export default function Certifications() {
  const listCertifications = [
        {
      image: Cert2,
      title: "AWS Certified Cloud Practictioner",
      issuer: "Amazon",
      date: "August 2025",
      link: "#",
    },
    {
      image: Cert1,
      title: "Cloud and Network Security",
      issuer: "Cybershujaa",
      date: "August 2025",
      link: "#",
    },

    {
      image: Cert3,
      title: "AI Career Essentials",
      issuer: "ALX Africa",
      date: "October 2025",
      link: "#",
    },
        {
      image: Cert4,
      title: "Data Protection Course",
      issuer: "Strathmore University",
      date: "October 2025",
      link: "#",
    },
        {
      image: Cert5,
      title: "ISO 31000 Risk Manager",
      issuer: "PECB",
      date: "October 2025",
      link: "#",
    },
        {
      image: Cert6,
      title: "Ignite Program:Artificial Intelligence Course",
      issuer: "Scratch & Script",
      date: "November 2024",
      link: "#",
    },
            {
      image: Cert7,
      title: "Ignite Program:Cyber Security Course",
      issuer: "Scratch & Script",
      date: "November 2024",
      link: "#",
    },
        {
      image: Cert8,
      title: "Cyber Security Essentials",
      issuer: "ALX Africa",
      date: "October 2025",
      link: "#",
    },
        {
      image: Cert9,
      title: "ISO/IEC 27400 Lead Manager",
      issuer: "PECB",
      date: "September 2025",
      link: "#",
    },
            {
      image: Cert10,
      title: "ISO/IEC 27001 Internal Auditor Course",
      issuer: "MMCAfrica",
      date: "October 2023",
      link: "#",
    },
                {
      image: Cert11,
      title: "ISO 62443 Lead Implementer Course",
      issuer: "PECB",
      date: "October 2025",
      link: "#",
    },
                {
      image: Cert12,
      title: "ISO 27001 - 2022 Requirements and Documentation Course",
      issuer: "MMCAfrica",
      date: "August 2023",
      link: "#",
    },
  ];

  return (
    <main id="certifications" className="p-8 bg-black min-h-screen">
      {/* Header Section with AOS animation as seen in your hero code */}
      <section data-aos="fade-up" data-aos-delay="300">
        <header className="text-center max-w-2xl mx-auto">
          <h1 className="text-3xl text-white sm:text-5xl font-extrabold mb-6">
            My <span className="text-orange-600">Certificates</span>
          </h1>
          <p className="text-gray-400 mt-2 sm:mt-4 text-sm sm:text-lg">
            A collection of professional credentials and specialized courses I
            have completed to sharpen my technical expertise.
          </p>
        </header>
      </section>

      {/* Grid Section */}
      <section
        data-aos="fade-up"
        data-aos-delay="500"
        className="flex flex-wrap gap-8 justify-center mt-12"
      >
        {listCertifications.map((cert, index) => (
          <CertificationCard
            key={index}
            image={cert.image}
            title={cert.title}
            issuer={cert.issuer}
            date={cert.date}
            link={cert.link}
          />
        ))}
      </section>
    </main>
  );
}
