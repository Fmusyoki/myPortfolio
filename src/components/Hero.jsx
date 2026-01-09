import React from "react";
import github from "../assets/github.png";
import linkedin from "../assets/linkedin.png";
import fb from "../assets/facebook.png";
import IG from "../assets/instagram.png";
import fred from "../assets/fred.png";
import cv from "../assets/cv.pdf";

export default function Hero() {
  return (
    <main
      id="home"
      className="flex flex-col md:flex-row items-center justify-center w-full px-4 md:px-52 pb-4 md:pb-24 md:pt-32 pt-24 mt-14 md:mt-0 z-10"
    >
      <section
        className="flex-1 mr-28 md:text-left mt-10 md:mt-0 relative"
        data-aos="fade-up"
        data-aos-delay="500"
      >
        <div className="absolute -z-10 w-60 h-60 bg-[rgb(60,122,245)] rounded-full blur-3xl opacity-50 -top-5 -left-12"></div>
        <header>
          <h1 className="text-4xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            Fred Musyoki
          </h1>
          <h2 className="text-xl sm:text-4xl md:text-2xl font-bold text-[#0f264a] md:text-[#4479ec] mb-2">
            Fullstack Software Developer
          </h2>
        </header>
        <p className="text-base sm:text-lg md:text-lg text-gray-200 mb-6">
          Proficient in MERN Stack and Python (Django) . With a deep
          understanding of cybersecurity best practices such ISO 27000 and SOC 2
          Standards.
        </p>
        <div className="flex items-center space-x-4 mb-6">
          <a href="">
            <img src={github} alt="github" className="w-11 h-11" />
          </a>
          <a href="">
            <img src={linkedin} alt="github" className="w-11 h-11" />
          </a>
          <a href="">
            <img src={fb} alt="github" className="w-11 h-11" />
          </a>
          <a href="">
            <img src={IG} alt="github" className="w-11 h-11" />
          </a>
        </div>
        <a href={cv} download>
          <button className="inline-flex text-white border-2 py-2 px-6 focus:outline-none hover:bg-[#1b9c3d] hover:shadow-[0_0_40px_rgba(128,0,128,0.7)] rounded-full text-lg">
            Download CV
          </button>
        </a>
      </section>

      <figure
        data-aos="fade-up"
        data-aos-delay="500"
        className="flex-1 flex justify-center md:justify-end mt-0"
      >
        <img
          src={fred}
          alt="Hero Image"
          className="h-[300px] sm:h-[400px] md:h-[485px] w-[250px] sm:w-[480px] object-cover rounded-lg"
        />
      </figure>
    </main>
  );
}
