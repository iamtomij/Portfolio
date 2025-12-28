import React, { useState, useEffect } from 'react';
import Flex from '../component/Flex';
import Contener from '../component/Contener';
import { HiMenuAlt3, HiX } from 'react-icons/hi';

const Nav = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navLinks = ["Home", "About", "Skills", "Projects", "Contact"];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full top-0 z-[999] transition-all duration-500 ${
      scrolled ? 'bg-[#0B1120]/80 backdrop-blur-lg py-3 shadow-lg' : 'bg-transparent py-5'
    }`}>
      <Contener>
        <Flex className='justify-between items-center px-4'>
          <h2 className="text-3xl font-black tracking-tighter cursor-pointer group">
            <span className="bg-gradient-to-r from-[#1baaf1] to-[#37D8FA] bg-clip-text text-transparent group-hover:drop-shadow-[0_0_10px_rgba(27,170,241,0.5)] transition-all">
              Tomij
            </span>
            <span className="text-[#37D8FA]">.</span>
          </h2>

          <ul className='hidden md:flex gap-10'>
            {navLinks.map((link) => (
              <li key={link} className="relative group">
                <a
                  href={`#${link}`}
                  className='text-[16px] text-white/90 font-semibold tracking-wide hover:text-[#37D8FA] transition-all duration-300'
                >
                  {link}
                </a>
                <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-[#37D8FA] transition-all duration-300 group-hover:w-full"></span>
              </li>
            ))}
          </ul>

          <div className='md:hidden'>
            <button
              onClick={() => setOpen(!open)}
              className='text-white text-3xl transition-transform active:scale-90'
            >
              {open ? <HiX className="text-[#37D8FA]" /> : <HiMenuAlt3 />}
            </button>
          </div>
        </Flex>

        <div className={`fixed inset-0 bg-[#0B1120]/60 backdrop-blur-sm md:hidden transition-opacity duration-500 ${
          open ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`} onClick={() => setOpen(false)}>
          
          <ul
            className={`absolute right-0 top-0 h-screen w-[70%] bg-[#0C2246] shadow-2xl flex flex-col pt-24 px-8 gap-6 transition-transform duration-500 ease-out ${
              open ? 'translate-x-0' : 'translate-x-full'
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            {navLinks.map((link, index) => (
              <li 
                key={link} 
                className={`transform transition-all duration-500 ${
                  open ? 'translate-x-0 opacity-100' : 'translate-x-10 opacity-0'
                }`}
              >
                <a
                  href={`#${link}`}
                  onClick={() => setOpen(false)}
                  className='text-2xl text-white font-bold hover:text-[#37D8FA] flex items-center gap-3'
                >
                  <span className="text-sm text-[#37D8FA] font-mono">0{index + 1}.</span>
                  {link}
                </a>
              </li>
            ))}
            
            <div className="mt-auto pb-10">
              <div className="w-10 h-[2px] bg-[#37D8FA] mb-4"></div>
              <p className="text-white/40 text-xs tracking-widest uppercase italic">Web Developer Portfolio</p>
            </div>
          </ul>
        </div>
      </Contener>
    </nav>
  );
};

export default Nav;