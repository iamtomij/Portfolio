import React from "react";
import Contener from "../component/Contener";
import Title from "../component/Title";
import Flex from "../component/Flex";
import ListItems from "../component/ListItems";
import Image from "../component/Image";
import MyImag from "../image/myIMg.png";

const About = () => {
  return (
    <section id="About" className="bg-[#131720] py-20 overflow-hidden">
      <Contener>
        <div className="px-4">
          <Title head_title="About Me" />

          <Flex className="flex-col md:flex-row items-center gap-12 lg:gap-20 mt-12">
            <div className="w-full md:w-5/12 flex justify-center">
              <div className="relative group">
                <div className="absolute -inset-4 bg-gradient-to-tr from-[#1FB1F9] to-[#37D8FA] opacity-20 blur-2xl rounded-full group-hover:opacity-40 transition-opacity duration-500"></div>

                <div className="relative w-64 h-64 sm:w-72 sm:h-72 md:w-80 md:h-80 lg:w-[380px] lg:h-[380px] overflow-hidden rounded-2xl border-2 border-white/10 z-10">
                  <Image
                    src={MyImag}
                    className="w-full h-full object-cover object-top transform group-hover:scale-110 transition-transform duration-700 ease-in-out"
                  />
                </div>

                <div className="absolute -top-3 -left-3 w-12 h-12 border-t-4 border-l-4 border-[#1FB1F9] z-20"></div>
                <div className="absolute -bottom-3 -right-3 w-12 h-12 border-b-4 border-r-4 border-[#1FB1F9] z-20"></div>
              </div>
            </div>

            <div className="w-full md:w-7/12">
              <h3 className="text-[#1FB1F9] font-medium tracking-widest uppercase text-sm mb-3">
                Experience & Vision
              </h3>
              <h2 className="text-white text-2xl md:text-4xl font-extrabold leading-tight">
                Front-end Web Developer & <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#1FB1F9] to-[#37D8FA]">
                  Creative Problem Solver
                </span>
              </h2>

              <div className="space-y-5 mt-8 text-[#bbc2ca] text-lg leading-relaxed max-w-2xl">
                <p>
                  I'm a passionate{" "}
                  <span className="text-white font-medium">
                    front-end web developer
                  </span>{" "}
                  with a keen eye for design and detail. I love transforming
                  ideas into elegant, user-friendly web applications using the
                  latest technologies.
                </p>

                <p>
                  With expertise in{" "}
                  <span className="text-[#1FB1F9]">React.js</span> and{" "}
                  <span className="text-[#1FB1F9]">Tailwind CSS</span>, I build
                  responsive, high-performance websites that deliver exceptional
                  user experiences.
                </p>
              </div>

              <ul className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  "Education: Computer Science",
                  "Focus: Modern Web Tech",
                  "Interests: UI/UX Design",
                  "Open Source Enthusiast",
                ].map((text, idx) => (
                  <ListItems
                    key={idx}
                    Items={
                      <div className="flex items-center gap-3 bg-white/5 p-3 rounded-lg border border-white/5 hover:border-[#1FB1F9]/40 transition-all duration-300">
                        <span className="w-2 h-2 rounded-full bg-[#1FB1F9] shadow-[0_0_10px_#1FB1F9]"></span>
                        <span className="text-white/80 text-sm font-medium">
                          {text}
                        </span>
                      </div>
                    }
                  />
                ))}
              </ul>
            </div>
          </Flex>
        </div>
      </Contener>
    </section>
  );
};

export default About;
