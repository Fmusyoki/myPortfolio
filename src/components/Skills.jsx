import React from "react";
// Assuming assets are correctly mapped in your project
import AWS11 from "../assets/aws2.svg";
import icon_react from "../assets/react.svg";
import tailwindcss from "../assets/tailwindcss.png";
import python from "../assets/python.svg";
import gi from "../assets/gi.svg";
import mongo from "../assets/MongoDB.png"
import mysql from "../assets/mysql.svg"
import postgresql from "../assets/postgresql.svg"
import node from "../assets/node.svg"
import express from "../assets/express.svg"
import wordpress from "../assets/wordpress.svg"
import ISO from "../assets/ISO.svg"
import HTML from "../assets/HTML5.svg"
import django from "../assets/django.svg"
import Excel from "../assets/EXCEL.svg"
import SPSS from "../assets/SPSS.svg"



const skillsData = [
    {
    id: 2,
    image: icon_react,
    title: "React js",
    level: 90,
    description: "Expertise in Hooks, Context API, and Next.js frameworks.",
  },
  {
    id: 1,
    image: AWS11,
    title: "AWS Cloud",
    level: 75, // Added level percentage
    description: "Building reactive SPAs with Vuex and Composition API.",
  },

  {
    id: 3,
    image: tailwindcss,
    title: "Tailwindcss",
    level: 95,
    description: "Utility-first CSS for rapid and responsive UI development.",
  },
  {
    id: 4,
    image: python,
    title: "python",
    level: 75,
    description: "Robust backend development with Eloquent and Blade.",
  },

  {
    id: 5,
    image: gi,
    title: "Git",
    level: 75,
    description: "Procificient with Git",
  },
  {
    id: 6,
    image: mongo,
    title: "MongoDB",
    level: 80,
    description: "Experience with MongoDB and Mongoose for database design.",
  },
  {
    id: 7,
    image: mysql,
    title: "MySQL",
    level: 85,
    description: "Experience with MySQL for database design.",
  },
  {
    id: 8,
    image: postgresql,
    title: "PostgreSQL",
    level: 55,
    description: "Experience with PostgreSQL for database design.",
  },
  {
    id: 9,
    image: node,
    title: "Node.js",
    level: 75,
    description: "Experience with Node.js for backend development.",
  },
  {
    id: 10,
    image: express,
    title: "Express.js",
    level: 70,
    description: "Experience with Express.js for building RESTful APIs.",
  },
  {
    id: 11,
    image: wordpress,
    title: "WordPress", 
    level: 85,
    description: "Skilled in WordPress for CMS and website development.",
  },
  {
    id: 12,
    image: ISO,
    title: "ISO Standards",
    level: 75,
    description: "Knowledgeable in ISO standards for quality management.",
  },
  {
    id: 13,
    image: HTML,
    title: "HTML5",
    level: 95,
    description: "Proficient in HTML5 for structuring web content."
  },
  {     
    id: 14,
    image: django,
    title: "Django",
    level: 70,
    description: "Experience with Django for building web applications.",
  },
  {     
    id: 15,
    image: Excel,
    title: "Excel",
    level: 85,
    description: "Proficient in Excel for data analysis and visualization.",
  },
  {     
    id: 16,
    image: SPSS,
    title: "SPSS",
    level: 80,
    description: "Experience with SPSS for statistical analysis.",
  },

];

// Refined SkillBox with Progress Bar
const SkillBox = ({ image, title, description, level }) => (
  <article className="bg-gray-800 p-4 sm:p-4 rounded-lg shadow-lg text-center hover:bg-gray-700 transition-all duration-300 group">
    <figure className="flex justify-center mb-4">
      <img
        src={image}
        alt={title}
        className="w-12 h-12 sm:w-20 sm:h-20 object-contain group-hover:scale-110 transition-transform"
      />
    </figure>
    <header>
      <h3 className="text-lg sm:text-xl font-semibold mb-1 text-white">
        {title}
      </h3>
    </header>
    
    {/* Skill Level Bar */}
    <div className="w-full bg-gray-700 rounded-full h-2.5 mb-4 mt-2">
      <div 
        className="bg-yellow-500 h-2.5 rounded-full transition-all duration-500" 
        style={{ width: `${level}%` }}
      ></div>
      <span className="text-xs text-green-500 mt-1 block text-right">{level}% Mastery</span>
    </div>

    <p className="text-white text-sm sm:text-base">{description}</p>
  </article>
);

export default function Skills() {
  return (
    <div id="skills" className="relative py-20 bg-gray-950 overflow-hidden">
      {/* Background Decoration */}
      <img
        src={""}
        alt="Decoration"
        className="absolute z-10 left-2 top-2 sm:left-16 sm:top-32 transform -rotate-12 w-24 h-auto sm:w-32 opacity-20 pointer-events-none"
      />

      <div
        data-aos="fade-up"
        data-aos-delay="300"
        className="relative z-20 text-center space-y-6 sm:space-y-10 container mx-auto px-4"
      >
        <header>
          <h1 className="text-3xl sm:text-4xl font-bold text-white">
            My <span className="text-orange-600">Skills</span>
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto">
            My technical stack and proficiency levels in modern web technologies.
          </p>
        </header>

        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-4">
          {skillsData.map((skill) => (
            <SkillBox
              key={skill.id}
              image={skill.image}
              title={skill.title}
              level={skill.level}
              description={skill.description}
            />
          ))}
        </section>
      </div>
    </div>
  );
}