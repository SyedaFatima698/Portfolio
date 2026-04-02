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
            {/* row + vertical spacing */}
            <div className="w-full sm:w-1/2 lg:w-1/3 px-4">
              {/* Project Card 1 */}
              <div className="shadow-lg rounded-lg overflow-hidden h-full">
                <Image
                  src={"/digitech_infra.png"}
                  alt="project"
                  width={500}
                  height={500}
                  className="rounded-lg shadow-md"
                />
              </div>
            </div>
            <div className="w-full sm:w-1/2 lg:w-1/3 px-4">
              <div className="shadow-lg rounded-lg  overflow-hidden h-full">
                <Image
                  src={"/quality_ethnic_foods.png"}
                  alt="project"
                  width={500}
                  height={300}
                  className=" shadow-md"
                />
              </div>
            </div>
            <div className="w-full sm:w-1/2 lg:w-1/3 px-4">
              <div className="shadow-lg rounded-lg overflow-hidden h-full">
                <Image
                  src={"/energy_update.png"}
                  alt="project"
                  width={500}
                  height={300}
                  className=" shadow-md"
                />
              </div>
            </div>
            <div className="w-full sm:w-1/2 lg:w-1/3 px-4">
              <div className="shadow-lg rounded-lg overflow-hidden h-full">
                <Image
                  src={"/amy_grill_and_graze.png"}
                  alt="project"
                  width={500}
                  height={300}
                  className=" shadow-md"
                />
              </div>
            </div>
            <div className="w-full sm:w-1/2 lg:w-1/3 px-4">
              <div className="shadow-lg rounded-lg overflow-hidden h-full">
                <Image
                  src={"/vertexTek.png"}
                  alt="project"
                  width={500}
                  height={300}
                  className=" shadow-md"
                />
              </div>
            </div>
            {/* <div className="w-full sm:w-1/2 lg:w-1/3 px-4">
              <div className="shadow-lg  overflow-hidden h-full">
                <Image
                  src={"/p1.webp"}
                  alt="project"
                  width={500}
                  height={300}
                  className=" shadow-md"
                />
              </div>
            </div> */}
          </div>
        </div>
      </div>
    </>
  );
}

export default ProjectSection;
