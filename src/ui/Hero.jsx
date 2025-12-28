import React from 'react'
import { motion } from "framer-motion"
import Contener from '../component/Contener'
import Flex from '../component/Flex'
import Button from '../component/Button'
import { GoDownload } from "react-icons/go";
import { MdMailOutline } from "react-icons/md";
import cvFile from "../assets/Tomij Front-end Developer.pdf";

const Hero = () => {
  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = cvFile;
    link.setAttribute("download", "Md. Tomij Uddin Front-end Developer.pdf"); 
    document.body.appendChild(link);
    link.click();
    link.remove(); 
  };

  return (
    <section id="Home" className='bg-gradient-to-r from-[#0C2246] via-[#12476A] to-[#0D4669] pt-[80px] pb-[80px] md:pt-[150px] md:pb-[150px] overflow-hidden flex items-center min-h-screen'>
      <Contener className='text-center px-4'> 

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl sm:text-5xl md:text-7xl font-extrabold text-white leading-tight"
        >
           I'm{" "}
          <span className="bg-gradient-to-r from-[#1baaf1] to-[#37D8FA] bg-clip-text text-transparent">
            Md. Tomij Uddin
          </span>
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className='text-2xl sm:text-3xl md:text-4xl font-medium text-[#CCD6F6] mt-4'
        >
          Front-end Web Developer
        </motion.h2>
      
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className='text-base sm:text-lg md:text-xl font-normal text-[#98A4B3] mt-6 max-w-2xl mx-auto leading-relaxed' 
        >
          Crafting beautiful, responsive web experiences with modern technologies. 
          Dedicated to clean code and pixel-perfect design.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
        >
          <Flex className='justify-center flex-col sm:flex-row gap-4 mt-10'> 
            <button
              onClick={handleDownload}
              className='text-base sm:text-lg font-semibold rounded-full bg-[#1FB1F9] px-8 py-3 flex items-center justify-center gap-2 hover:bg-[#37D8FA] hover:shadow-[0_0_20px_rgba(31,177,249,0.4)] transition-all duration-300 w-full sm:w-auto text-white'
            >
              <GoDownload size={22} /> Download CV
            </button>

            <Button
              className='text-base sm:text-lg font-semibold border-2 border-[#1FB1F9] rounded-full px-8 py-3 text-[#1FB1F9] hover:bg-[#1FB1F9]/10 transition-all duration-300 w-full sm:w-auto'
              Items={
                <div className='flex items-center justify-center gap-2'>
                  <MdMailOutline size={22} /> Contact Me
                </div>
              }
            />
          </Flex>
        </motion.div>
      </Contener>
    </section>
  )
}

export default Hero