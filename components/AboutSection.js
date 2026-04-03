"use client";
import React from "react";
import Image from "next/image";
import { FiDownload } from "react-icons/fi";
import { motion } from "framer-motion";

function AboutSection() {
  return (
    <>
      <div id="about" className="py-12 bg-[#121121]">
        <div className="mx-auto w-[80%] ">
          <div className="flex flex-wrap mx-4 gap-y-8 mt-12">
            {/* row + vertical spacing */}

            <div className="w-full sm:w-1/2 lg:w-1/2 px-4 m-auto">
              <div className="overflow-hidden h-full">
                <h1 className="text-[20px] font-extrabold text-[#55e6a5]">
                  About Me
                </h1>
                <h1 className="text-[39px] font-extrabold text-[#55e6a5] uppercase">
                  Transforming
                  <span className="text-[#ffcc15] "> Visions</span>
                </h1>
                <div className="flex items-center gap-6">
                  <div className="w-[10%] border-t bg-slate-400 rounded-sm h-[5px]"></div>
                  <div className="lg:flex-1">
                    <p className="text-[20px] text-[#ffffff92] py-9">
                      As a dedicated Junior MERN Stack developer, I’m driven to
                      turn innovative ideas into reality through modern web
                      technologies, Alhamdulillah. With a solid foundation in
                      React.js, JavaScript, and full-stack development using
                      MySQL as my database, plus beginner-level experience in
                      Next.js, I focus on building efficient, responsive, and
                      impactful web applications. My passion for AI fuels my
                      vision, Insha'Allah, to contribute to a safer and smarter
                      digital world. I believe in continuous learning — always
                      striving to master new tools and techniques to transform
                      complex challenges into clean, user-friendly solutions,
                      Alhamdulillah.
                    </p>
                  </div>
                </div>
                <a href="/fatima_cv.pdf" target="_blank">
                  {" "}
                  <button className="px-[32px] py-[16px] w-full cursor-pointer bg-[#55e6a5] hover:bg-[#ffcc15] text-[18px] font-semibold flex items-center gap-3 transition-colors duration-300">
                    DOWNLOAD CV <FiDownload />
                  </button>
                </a>
              </div>
            </div>

            <div className="w-full sm:w-1/2 lg:w-1/2 px-4 m-auto">
              <motion.div
                className="overflow-hidden h-full m-auto"
                initial={{ opacity: 0, x: 100 }} // start offscreen to the right
                whileInView={{ opacity: 1, x: 0 }} // slide into place
                viewport={{ once: true, amount: 0.8 }} // trigger once when 30% visible
                transition={{
                  type: "spring",
                  stiffness: 100,
                  damping: 20,
                  duration: 1,
                }}
              >
                <div className="w-[92%] h-[500px] mt-[-60px] flex justify-end ml-auto bg-[#55e6a5]"></div>
                <div className="">
                  <Image
                    src={"/about_profile.png"}
                    alt="profile"
                    width={450}
                    height={200}
                    className="shadow-md mt-20 mt-[-400px]"
                  />
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default AboutSection;
