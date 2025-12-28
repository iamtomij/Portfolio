import React from 'react';
import { FaGithub, FaLinkedinIn, FaTwitter } from 'react-icons/fa'; 
import { AiOutlineMail } from 'react-icons/ai';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { name: 'GitHub', icon: FaGithub, url: 'https://github.com/iamtomij' },
    { name: 'LinkedIn', icon: FaLinkedinIn, url: 'https://www.linkedin.com/in/iam-tomij/' },
    { name: 'Twitter', icon: FaTwitter, url: 'https://x.com/iamtomij' },
    { name: 'Email', icon: AiOutlineMail, url: 'mailto:helloiamtomij@gmail.com' },
  ];

  return (
    <footer className="bg-[#0B1120] py-12 border-t border-white/5">
      <div className="container mx-auto px-4 flex flex-col items-center">
        
        {/* Social Icons Container */}
        <div className="flex space-x-5 mb-8"> 
          {socialLinks.map((link, index) => {
            const IconComponent = link.icon; 
            return (
              <a
                key={index}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-full flex items-center justify-center 
                           text-[#1FB1F9] border border-[#1FB1F9]/30 
                           hover:bg-[#1FB1F9] hover:text-[#0B1120] hover:border-[#1FB1F9]
                           transition-all duration-300 ease-in-out shadow-lg hover:shadow-[#1FB1F9]/20"
                aria-label={link.name}
              >
                <IconComponent className="w-5 h-5" /> 
              </a>
            );
          })}
        </div>

        {/* Copyright Text */}
        <div className="text-center">
          <p className="text-[#94A3B8] text-sm">
            © {currentYear} <span className="text-[#1FB1F9] font-semibold">Tomij</span>. All rights reserved.
          </p>
          <p className="text-[#64748B] text-xs mt-2 italic">
            Built with React & Tailwind CSS
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;