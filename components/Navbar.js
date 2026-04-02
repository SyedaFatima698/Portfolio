import Link from "next/link";
import React from "react";

function Navbar() {
  return (
    <>
      <div className="bg-[#141c27]">
        <nav className="flex justify-between items-center max-w-7xl mx-auto px-4 sm:px-6 lg:px-26 py-5 text-white">
          <div>
            <h1 className="text-[25px] font-extrabold">
              WEB<span className="text-[#ffcc15] ">DEV</span>
            </h1>
          </div>
          <div className="flex gap-8 uppercase text-base font-semibold text-[17px]">
            <Link
              className="relative inline-block 
              hover:text-[#ffcc15] 
              transition-colors duration-300

              after:content-[''] 
              after:absolute 
              after:left-1/2 
              after:bottom-0 
              after:h-[2px] 
              after:w-0 
              after:bg-[#ffcc15] 
              after:transition-all 
              after:duration-300
              after:-translate-x-1/2

              hover:after:w-full"
              href="/"
            >
              Home
            </Link>
            <Link
              className="relative inline-block 
              hover:text-[#ffcc15] 
              transition-colors duration-300

              after:content-[''] 
              after:absolute 
              after:left-1/2 
              after:bottom-0 
              after:h-[2px] 
              after:w-0 
              after:bg-[#ffcc15] 
              after:transition-all 
              after:duration-300
              after:-translate-x-1/2

              hover:after:w-full"
              href="#services"
            >
              Services
            </Link>
            <Link
              className="relative inline-block 
              hover:text-[#ffcc15] 
              transition-colors duration-300

              after:content-[''] 
              after:absolute 
              after:left-1/2 
              after:bottom-0 
              after:h-[2px] 
              after:w-0 
              after:bg-[#ffcc15] 
              after:transition-all 
              after:duration-300
              after:-translate-x-1/2

              hover:after:w-full"
              href="#about"
            >
              About
            </Link>
            <Link
              className="relative inline-block 
              hover:text-[#ffcc15] 
              transition-colors duration-300

              after:content-[''] 
              after:absolute 
              after:left-1/2 
              after:bottom-0 
              after:h-[2px] 
              after:w-0 
              after:bg-[#ffcc15] 
              after:transition-all 
              after:duration-300
              after:-translate-x-1/2

              hover:after:w-full"
              href="#education"
            >
              Skills
            </Link>
            <Link
              className="relative inline-block 
              hover:text-[#ffcc15] 
              transition-colors duration-300

              after:content-[''] 
              after:absolute 
              after:left-1/2 
              after:bottom-0 
              after:h-[2px] 
              after:w-0 
              after:bg-[#ffcc15] 
              after:transition-all 
              after:duration-300
              after:-translate-x-1/2

              hover:after:w-full"
              href="#project"
            >
              Projects
            </Link>
            <Link
              className="relative inline-block 
              hover:text-[#ffcc15] 
              transition-colors duration-300

              after:content-[''] 
              after:absolute 
              after:left-1/2 
              after:bottom-0 
              after:h-[2px] 
              after:w-0 
              after:bg-[#ffcc15] 
              after:transition-all 
              after:duration-300
              after:-translate-x-1/2

              hover:after:w-full"
              href="#contact"
            >
              Conact
            </Link>
          </div>
        </nav>
      </div>
    </>
  );
}

export default Navbar;
