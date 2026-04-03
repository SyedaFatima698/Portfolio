"use client";
import React from "react";
import Image from "next/image";
import { FiDownload } from "react-icons/fi";
import { TypeAnimation } from 'react-type-animation';
import ParticleBackground from "./ParticleBackground";

function HeroSection() {
  return (
    <div className="py-9 hero-bg relative overflow-hidden">
      {" "}
      {/* add relative + overflow-hidden */}
      <ParticleBackground /> {/* ← add this */}
      <div className="mx-auto w-[80%] relative z-10">
        {" "}
        {/* add relative z-10 */}
        <div className="flex flex-wrap gap-y-8">
          <div className="w-full sm:w-1/2 lg:w-1/2 px-4 m-auto">
            <div className="overflow-hidden h-full">
              <h1 className="text-[50px] font-extrabold text-white">
                Hi, I'M<span className="text-[#ffcc15]"> Fatima!</span>
              </h1>
              <h1 className="text-[48px] font-extrabold text-[#55e6a5]">
                <TypeAnimation
                  sequence={[
                    "React Developer",
                    2000,
                    "",
                    500,
                    "MERN Developer",
                    2000,
                    "",
                    500,
                    "Frontend Developer",
                    2000,
                    "",
                    500,
                  ]}
                  speed={50}
                  repeat={Infinity}
                />
              </h1>
              <p className="text-[20px] text-[#ffffff92] pb-5">
                Hi, I'm Fatima — a Junior MERN Stack Developer from Karachi...
              </p>
              <a href="/fatima_cv.pdf" target="_blank" ><button className="px-[32px] py-[16px] cursor-pointer bg-[#55e6a5] hover:bg-[#ffcc15] text-[18px] font-semibold flex items-center gap-4 transition-colors duration-300">
                DOWNLOAD CV <FiDownload />
              </button></a>
            </div>
          </div>
          <div className="w-full sm:w-1/2 lg:w-1/2 px-4">
            <div className="rounded-lg overflow-hidden h-full">
              <Image
                src="/profile_picture.png"
                alt="profile"
                width={500}
                height={300}
                className="shadow-lg rounded-full"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HeroSection;
