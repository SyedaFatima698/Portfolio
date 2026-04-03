"use client";
import React from "react";
import Image from "next/image";
import { FaCode } from "react-icons/fa";
import { BsDatabaseFillLock } from "react-icons/bs";
import { HiSquare3Stack3D } from "react-icons/hi2";
import { motion } from "framer-motion";

const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.3, // delay between each card
    },
  },
};

const leftCardVariants = {
  hidden: { opacity: 0, x: -100 },
  show: {
    opacity: 1,
    x: 0,
    transition: { type: "spring", stiffness: 100, damping: 20 },
  },
};

const middleCardVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  show: {
    opacity: 1,
    scale: 1,
    transition: { type: "spring", stiffness: 100, damping: 20 },
  },
};

const rightCardVariants = {
  hidden: { opacity: 0, x: 100 },
  show: {
    opacity: 1,
    x: 0,
    transition: { type: "spring", stiffness: 100, damping: 20 },
  },
};

export default function SkillsSection() {
  return (
    <>
      <div id="services" className="bg-[#121212] py-24">
        <div className="mx-auto w-[80%] ">
          <h1 className="text-[45px] font-extrabold text-white text-center">
            MY <span className="text-[#ffcc15] ">SERVICES</span>
          </h1>
          <motion.div
            className="flex flex-wrap -mx-4 gap-y-8 mt-12"
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
          >
            {/* LEFT CARD */}
            <motion.div
              className="w-full sm:w-1/2 lg:w-1/3 px-4"
              variants={leftCardVariants}
            >
              <div
                className="text-center overflow-hidden h-full py-8 text-white px-4 bg-[#B91C1C] m-auto
          transition-transform duration-300 ease-in-out cursor-pointer hover:-rotate-3"
              >
                <div className="bg-white rounded-lg text-[#B91C1C] px-5 w-[30%] py-4 text-center m-auto text-5xl">
                  <FaCode />
                </div>
                <h2 className="text-[40px] font-bold py-5">Frontend</h2>
                <p className="text-[17px] uppercase">
                  Crafting visually stunning, user-friendly, and responsive
                  interfaces with ReactJs. Enhancing user experience through
                  intuitive design and interactive elements.
                </p>
              </div>
            </motion.div>

            {/* MIDDLE CARD */}
            <motion.div
              className="w-full sm:w-1/2 lg:w-1/3 px-4"
              variants={middleCardVariants}
            >
              <div
                className="text-center overflow-hidden h-full py-8 text-white px-4 bg-[#C2410C] m-auto
          transition-transform duration-300 ease-in-out cursor-pointer hover:scale-105"
              >
                <div className="rounded-lg text-white px-4 !m-auto text-7xl flex justify-center">
                  <BsDatabaseFillLock />
                </div>
                <h2 className="text-[40px] font-bold py-5">Backend</h2>
                <p className="text-[17px] uppercase">
                  Delivering dynamic, responsive, and seamless end-to-end web
                  applications integrating frontend and backend expertise.
                  Combining design and functionality for captivating digital
                  experiences.
                </p>
              </div>
            </motion.div>

            {/* RIGHT CARD */}
            <motion.div
              className="w-full sm:w-1/2 lg:w-1/3 px-4"
              variants={rightCardVariants}
            >
              <div
                className="text-center overflow-hidden h-full py-8 text-white px-4 bg-[#1D4ED8] m-auto
          transition-transform duration-300 ease-in-out cursor-pointer hover:rotate-3"
              >
                <div className="text-white px-5 text-7xl flex justify-center">
                  <HiSquare3Stack3D />
                </div>
                <h2 className="text-[40px] font-bold py-5">Fullstack</h2>
                <p className="text-[17px] uppercase">
                  Delivering end-to-end solutions, combining frontend and
                  backend expertise to create dynamic, responsive, and
                  high-performance web applications. Combining design and
                  functionality.
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </>
  );
}
