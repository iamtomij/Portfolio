import React from 'react';
import { AiOutlineMail, AiOutlinePhone, AiOutlineEnvironment } from 'react-icons/ai'; 
import Contener from '../component/Contener';

const Contact = () => {
  // কাস্টম ইনপুট কম্পোনেন্ট (থিমের সাথে ম্যাচ করা)
  const InputField = ({ label, type, placeholder, name }) => (
    <div className="mb-5">
      <label htmlFor={name} className="block text-sm font-medium text-gray-400 mb-1 ml-1">
        {label}
      </label>
      <input
        type={type}
        id={name}
        name={name}
        placeholder={placeholder}
        required
        className="mt-1 block w-full px-4 py-3 bg-[#131B2D] border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-[#1FB1F9] focus:ring-1 focus:ring-[#1FB1F9] transition-all duration-300"
      />
    </div>
  );

  return (
    <section id="Contact" className="py-24 bg-[#0B0F17]">
      <Contener>
        {/* Title Section */}
        <div className="text-center mb-16">
          <h2 className="text-[#1FB1F9] text-4xl md:text-5xl font-bold mb-4">Get In Touch</h2>
          <div className="w-20 h-1 bg-[#1FB1F9] mx-auto rounded-full"></div>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 px-4">
          
          {/* Left Side: Contact Info */}
          <div className="lg:w-5/12 space-y-8">
            <div>
              <h2 className="text-3xl font-bold text-white mb-4">Let's Connect</h2>
              <p className="text-gray-400 text-lg leading-relaxed">
                I'm always open to discussing new projects, creative ideas, or opportunities 
                to be part of your vision. Feel free to reach out!
              </p>
            </div>

            <div className="space-y-6">
              {/* Email */}
              <div className="flex items-center gap-4 group">
                <div className="w-12 h-12 rounded-lg bg-[#1FB1F9]/10 flex items-center justify-center text-[#1FB1F9] group-hover:bg-[#1FB1F9] group-hover:text-white transition-all duration-300">
                  <AiOutlineMail size={24} />
                </div>
                <div>
                  <p className="text-xs text-gray-500 uppercase tracking-widest">Email</p>
                  <a href="mailto:helloiamtomij@gmail.com" className="text-white hover:text-[#1FB1F9] transition-colors font-medium">
                    helloiamtomij@gmail.com
                  </a>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-center gap-4 group">
                <div className="w-12 h-12 rounded-lg bg-[#1FB1F9]/10 flex items-center justify-center text-[#1FB1F9] group-hover:bg-[#1FB1F9] group-hover:text-white transition-all duration-300">
                  <AiOutlinePhone size={24} />
                </div>
                <div>
                  <p className="text-xs text-gray-500 uppercase tracking-widest">Phone</p>
                  <a href="tel:+8801719213787" className="text-white hover:text-[#1FB1F9] transition-colors font-medium">
                    +8801719213787 (WhatsApp)
                  </a>
                </div>
              </div>

              {/* Location */}
              <div className="flex items-center gap-4 group">
                <div className="w-12 h-12 rounded-lg bg-[#1FB1F9]/10 flex items-center justify-center text-[#1FB1F9] group-hover:bg-[#1FB1F9] group-hover:text-white transition-all duration-300">
                  <AiOutlineEnvironment size={24} />
                </div>
                <div>
                  <p className="text-xs text-gray-500 uppercase tracking-widest">Location</p>
                  <p className="text-white font-medium">Savar, Dhaka, Bangladesh</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side: Form */}
          <div className="lg:w-7/12 bg-[#121A2A] p-8 md:p-10 rounded-2xl border border-white/5 shadow-2xl">
            <form onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <InputField label="Name" type="text" placeholder="Your Name" name="name" />
                <InputField label="Email" type="email" placeholder="Email Address" name="email" />
              </div>
              
              <div className="mb-8">
                <label htmlFor="message" className="block text-sm font-medium text-gray-400 mb-1 ml-1">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  required
                  placeholder="Tell me about your project..."
                  className="mt-1 block w-full px-4 py-3 bg-[#131B2D] border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-[#1FB1F9] focus:ring-1 focus:ring-[#1FB1F9] transition-all duration-300 resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 px-6 rounded-lg text-lg font-bold text-[#0B0F17] bg-[#1FB1F9] hover:bg-[#37D8FA] hover:shadow-[0_10px_20px_rgba(31,177,249,0.3)] transition-all duration-300 transform hover:-translate-y-1"
              >
                Send Message
              </button>
            </form>
          </div>

        </div>
      </Contener>
    </section>
  );
};

export default Contact;