"use client";
import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.2, // delay between each card
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring",
      bounce: 0.2,
      duration: 0.8,
    },
  },
};

export default function Projects() {
  const projects = [
    {
      img: "/digitech_infra.png",
      title: "Digital Solutions & Software Development Company",
      link: "https://www.digitechinfra.com/",
    },
    {
      img: "/quality_ethnic_foods.png",
      title: "Quality Ethnic Foods",
      link: "https://www.beta.qualityethnicfoods.com/",
    },
    {
      img: "/energy_update.png",
      title: "Energy Update",
      link: "https://www.energyupdate.com.pk/",
    },
    {
      img: "/amy_grill_and_graze.png",
      title: "Amy Grill & Graze",
      link: "https://amy.cybersecure11.com/",
    },
    {
      img: "/vertexTek.png",
      title: "VertexTek",
      link: "https://thevertextek.com/",
    },
  ];

  return (
    <>
      <div id="project" className="bg-[#121212] pt-32 pb-4">
        <div className="mx-auto w-[80%] ">
          <h1 className="text-[45px] font-extrabold text-white text-center">
            PRO<span className="text-[#ffcc15] ">JECTS</span>
          </h1>
          <motion.div
            className="flex flex-wrap -mx-4 gap-y-8 mt-12"
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
          >
            {projects.map((project, index) => (
              <motion.div
                className="w-full sm:w-1/2 lg:w-1/3 px-4"
                key={index}
                variants={cardVariants}
              >
                <div className="shadow-lg rounded-xl overflow-hidden h-full relative group">
                  <Image
                    src={project.img}
                    alt="project"
                    width={500}
                    height={300}
                  />
                  <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition duration-300 flex flex-col justify-center items-center text-center px-4">
                    <h3 className="text-white font-bold">{project.title}</h3>
                    <a href={project.link} target="_blank">
                      <button className="bg-yellow-400 px-4 py-1 mt-3">
                        Live Demo
                      </button>
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </>
  );
}
