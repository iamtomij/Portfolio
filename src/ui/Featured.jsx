import React from "react";
import Duniya from '../image/CodeDuniya.png';
import Omah from '../image/Omah.png';
import SaulDesign from '../image/SaulDesign.png';

const projects = [
  {
    id: 1,
    name: "Code_Duniya",
    description:
      "A modern React & Tailwind web app for online learning, with responsive design, smooth animations, and an easy-to-use interface.",
    image: Duniya,
    tags: ["React", "Tailwind", "JavaScript"],
    demoLink: "#", // এখানে আপনার লাইভ লিঙ্ক থাকলে বসিয়ে দিন
    codeLink: "https://github.com/iamtomij/Code_Duniya",
  },
  {
    id: 2,
    name: "Omah",
    description:
      "Temukan Hunian Keluarga Sesuai Keinginanmu. Menyediakan berbagai pilihan hunian strategis di kota Anda dengan cara yang lebih mudah এবং nyaman.",
    image: Omah,
    tags: ["JavaScript", "CSS", "HTML"],
    demoLink: "https://iamtomij.github.io/Omah/",
    codeLink: "https://github.com/iamtomij/Omah",
  },
  {
    id: 3,
    name: "SaulDesign",
    description:
      "A creative UI design web project showcasing modern, responsive, and visually appealing interface concepts built with contemporary web technologies.",
    image: SaulDesign,
    tags: ["HTML", "CSS", "JavaScript"],
    demoLink: "https://iamtomij.github.io/SaulDesign/",
    codeLink: "https://github.com/iamtomij/SaulDesign",
  },
];

const Featured = () => {
  return (
    <section id="Projects" className="bg-[#0B0F17] text-white py-20 px-6 md:px-12">
      {/* Title Section */}
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-bold">
          <span className="text-[#1FB1F9]">Featured</span> Projects
        </h2>
        <div className="w-20 h-1 bg-[#1FB1F9] mx-auto mt-4 rounded-full"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-7xl mx-auto">
        {projects.map((project) => (
          <div
            key={project.id}
            className="group bg-[#121A2A] rounded-2xl overflow-hidden border border-white/5 shadow-lg hover:shadow-[#1FB1F9]/10 transition-all duration-500 hover:-translate-y-2"
          >
            {/* Project Image Container */}
            <div className="relative overflow-hidden h-52">
              <img
                src={project.image}
                alt={project.name}
                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F17] to-transparent opacity-60"></div>
            </div>

            {/* Content Section */}
            <div className="p-6">
              <h3 className="text-2xl font-bold mb-3 group-hover:text-[#1FB1F9] transition-colors">
                {project.name}
              </h3>
              <p className="text-gray-400 text-sm mb-5 leading-relaxed line-clamp-3">
                {project.description}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-6">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="bg-[#1FB1F9]/10 text-[#1FB1F9] text-xs font-semibold px-3 py-1 rounded-md border border-[#1FB1F9]/20"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="flex justify-between items-center gap-4">
                <a
                  href={project.demoLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 text-center bg-[#1FB1F9] hover:bg-[#37D8FA] text-[#0B0F17] py-2.5 rounded-lg text-sm font-bold transition-all shadow-lg active:scale-95"
                >
                  Live Demo
                </a>
                <a
                  href={project.codeLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 text-center border border-[#1FB1F9] text-[#1FB1F9] hover:bg-[#1FB1F9] hover:text-[#0B0F17] py-2.5 rounded-lg text-sm font-bold transition-all active:scale-95"
                >
                  View Code
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Featured;