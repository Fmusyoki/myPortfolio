import React from "react";
import about from "../assets/At.png";
export default function Hero() {
  return (
    <section
      id="about"
      className="min-h-screen overflow-hidden flex items-center justify-center text-white px-4 sm:px-6"
    >
      <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 items-center">
        <figure
          data-aos="fade-right"
          data-aos-delay="500"
          className="flex flex-wrap justify-center gap-4 relative"
        >
          {/* Decorative Background Gradient Circle */}
          <div className="h-[200px] sm:h-[300px] w-[300px] sm:w-[400px] lg:h-[300px] lg:w-[500px] bg-gradient-to-l from-[#0a70f4] via-[#2768ff] to-[#1b5cff] absolute transform rotate-12 z-0 right-5 -top-2 md:top-10 rounded-full"></div>

          {/* About Picture 1 (Small Top Left) */}
          <img
            src={about}
            alt="about picture 1"
            className="absolute -top-2 left-5 sm:left-10 transform -translate-y-12 z-20 w-24 h-24 sm:w-32 sm:h-32 rounded-3xl shadow-lg"
          />

          {/* About Picture 2 (Main Center) */}
          <img
            src={about}
            alt="about picture 2"
            className="relative z-10 w-36 h-44 sm:w-40 sm:h-40 md:w-72 md:h-96 rounded-lg shadow-lg"
          />

          {/* About Picture 3 (Small Bottom Right) */}
          <img
            src={about}
            alt="about picture "
            className="absolute bottom-0 right-5 sm:right-10 transform translate-y-12 z-10 w-20 h-20 sm:w-32 sm:h-32 rounded-3xl shadow-lg"
          />
        </figure>
        <article
          data-aos="fade-left"
          data-aos-delay="500"
          className="text-center lg:text-left relative"
        >
          {/* Decorative Background Blur Circle */}
          <div className="absolute z-0 w-40 h-40 sm:w-60 sm:h-60 bg-[#0059fe] rounded-full blur-3xl opacity-50 -top-5 left-10"></div>

          <header>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6">
              About Me
            </h1>
          </header>

          <p className="text-base sm:text-lg md:text-xl text-gray-300 mb-6 sm:mb-8 leading-relaxed">
            I am a Technology Enthusiast with over 3+ years of experience in
            software development and cybersecurity, specializing in ISO 27000
            Family of standards and SOC 2. Proficient in Python (Django) and
            JavaScript (React, Express & Node).
            <br />
            <br />
            Skilled in implementing secure authentication and authorization
            mechanisms, ensuring data integrity and protection. With a deep
            understanding of cybersecurity best practices based on ISO 27000
            standards and SOC 2 Framework. I also valuable experience as a data
            analyst, risk manager and a digital marketer
          </p>

          <footer>
            <a
              href="https://www.linkedin.com/in/fred-musyoki-9ba056278/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block"
            >
              <button className="inline-flex text-white border-2 py-2 px-4 sm:px-6 focus:outline-none hover:bg-[#02b20e] hover:shadow-[0_0_40px_rgba(128,0,128,0.7)] rounded-full text-sm sm:text-lg transition-all">
                Learn More
              </button>
            </a>
          </footer>
        </article>
      </div>
    </section>
  );
}
