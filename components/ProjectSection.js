import React from "react";
import Image from "next/image";

function ProjectSection() {
  return (
    <>
      <div id="project" className="bg-[#121212] pt-32 pb-4">
        <div className="mx-auto w-[80%] ">
          <h1 className="text-[45px] font-extrabold text-white text-center">
            PRO<span className="text-[#ffcc15] ">JECTS</span>
          </h1>
          <div className="flex flex-wrap -mx-4 gap-y-8 mt-12">
            {/* CARD 1 */}
            <div className="w-full sm:w-1/2 lg:w-1/3 px-4">
              <div className="shadow-lg rounded-xl overflow-hidden h-full relative group">
                <Image
                  src={"/digitech_infra.png"}
                  alt="project"
                  width={500}
                  height={500}
                />

                <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition duration-300 flex flex-col justify-center items-center text-center px-4">
                  <h3 className="text-white font-bold">
                    Digital Solutions & Software Development Company
                  </h3>

                  <a href="https://www.digitechinfra.com/" target="_blank">
                    <button className="bg-yellow-400 px-4 py-1 mt-3">
                      Live Demo
                    </button>
                  </a>
                </div>
              </div>
            </div>

            {/* CARD 2 */}
            <div className="w-full sm:w-1/2 lg:w-1/3 px-4">
              <div className="shadow-lg rounded-xl overflow-hidden h-full relative group">
                <Image
                  src={"/quality_ethnic_foods.png"}
                  alt="project"
                  width={500}
                  height={300}
                />

                <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition duration-300 flex flex-col justify-center items-center text-center px-4">
                  <h3 className="text-white font-bold">Quality Ethnic Foods</h3>

                  <a href="#" target="_blank">
                    <button className="bg-yellow-400 px-4 py-1 mt-3">
                      Live Demo
                    </button>
                  </a>
                </div>
              </div>
            </div>

            {/* CARD 3 */}
            <div className="w-full sm:w-1/2 lg:w-1/3 px-4">
              <div className="shadow-lg rounded-xl overflow-hidden h-full relative group">
                <Image
                  src={"/energy_update.png"}
                  alt="project"
                  width={500}
                  height={300}
                />

                <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition duration-300 flex flex-col justify-center items-center text-center px-4">
                  <h3 className="text-white font-bold">Energy Update</h3>
                  <p className="text-sm text-gray-300">Wordpress</p>

                  <a href="#" target="_blank">
                    <button className="bg-yellow-400 px-4 py-1 mt-3">
                      Live Demo
                    </button>
                  </a>
                </div>
              </div>
            </div>

            {/* CARD 4 */}
            <div className="w-full sm:w-1/2 lg:w-1/3 px-4">
              <div className="shadow-lg rounded-xl overflow-hidden h-full relative group">
                <Image
                  src={"/amy_grill_and_graze.png"}
                  alt="project"
                  width={500}
                  height={300}
                />

                <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition duration-300 flex flex-col justify-center items-center text-center px-4">
                  <h3 className="text-white font-bold">Amy Grill & Graze</h3>
                  <p className="text-sm text-gray-300">Wordpress</p>

                  <a href="#" target="_blank">
                    <button className="bg-yellow-400 px-4 py-1 mt-3">
                      Live Demo
                    </button>
                  </a>
                </div>
              </div>
            </div>

            {/* CARD 5 */}
            <div className="w-full sm:w-1/2 lg:w-1/3 px-4">
              <div className="shadow-lg rounded-xl overflow-hidden h-full relative group">
                <Image
                  src={"/vertexTek.png"}
                  alt="project"
                  width={500}
                  height={300}
                />

                <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition duration-300 flex flex-col justify-center items-center text-center px-4">
                  <h3 className="text-white font-bold">VertexTek</h3>
                  <p className="text-sm text-gray-300">Wordpress</p>

                  <a href="#" target="_blank">
                    <button className="bg-yellow-400 px-4 py-1 mt-3">
                      Live Demo
                    </button>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default ProjectSection;
