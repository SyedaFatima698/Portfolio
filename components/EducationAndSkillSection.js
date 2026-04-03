import Image from "next/image";
import React from "react";

function EducationAndSkillSection() {
  return (
    <>
      <div id="education" className="py-14 bg-[#09101a]">
        <div className=" mx-auto w-[80%] ">
          <div>
            <h1 className="text-[45px] font-extrabold text-white text-center uppercase">
              Education & <span className="text-[#ffcc15] ">Skill</span>
            </h1>
          </div>
          <div className="flex flex-wrap mt-8">
            {/* row + vertical spacing */}
            <div className="w-full sm:w-1/2 lg:w-1/2 px-4 m-auto my-8">
              <div className="overflow-hidden h-full ">
                <button className="px-[32px] py-[16px] border-2 border-[#55e6a5] text-[#55e6a5] text-[18px] font-semibold flex items-center gap-4">
                  2020 - 2022
                </button>
                <h1 className="text-[30px] font-extrabold text-white py-5 uppercase">
                  Matriculation
                </h1>
                <p className="text-[17px] text-[#ffffff92] pb-5 w-[80%]">
                  Completed Matriculation (2020–2022) with a focus on academic
                  excellence, developing fundamental knowledge in science,
                  mathematics, and communication skills.
                </p>
              </div>
            </div>

            <div className="w-full sm:w-1/2 lg:w-1/2 px-4 m-auto my-8">
              <div className="overflow-hidden h-full ">
                <button className="px-[32px] py-[16px] border-2 border-[#55e6a5] text-[#55e6a5] text-[18px] font-semibold flex items-center gap-4">
                  2022 - 2024
                </button>
                <h1 className="text-[30px] font-extrabold text-white py-5 uppercase">
                  Intermediate
                </h1>
                <p className="text-[17px] text-[#ffffff92] pb-5 w-[80%]">
                  Completed Intermediate (2022–2024), strengthening core concepts and enhancing analytical, communication, and problem-solving abilities.
                </p>
              </div>
            </div>

            <div className="w-full sm:w-1/2 lg:w-1/2 px-4 m-auto my-8">
              <div className="overflow-hidden h-full ">
                <button className="px-[32px] py-[16px] border-2 border-[#55e6a5] text-[#55e6a5] text-[18px] font-semibold flex items-center gap-4">
                  2024 - present
                </button>
                <h1 className="text-[30px] font-extrabold text-white py-5 uppercase">
                  Web Developer
                </h1>
                <p className="text-[17px] text-[#ffffff92] pb-5 w-[80%]">
                  Working as a Web Developer, continuously improving skills and delivering high-quality web solutions.
                </p>
              </div>
            </div>

            <div className="w-full sm:w-1/2 lg:w-1/2 px-4 m-auto my-8">
              <div className="overflow-hidden h-full ">
                <button className="px-[32px] py-[16px] border-2 border-[#55e6a5] text-[#55e6a5] text-[18px] font-semibold flex items-center gap-4">
                  2026 - 2029
                </button>
                <h1 className="text-[30px] font-extrabold text-white py-5 uppercase">
                  Virtual University
                </h1>
                <p className="text-[17px] text-[#ffffff92] pb-5 w-[80%]">
                  Lorem ipsum dolor sit amet consectetur adipisicing elit. Nemo
                  eligendi doloremque ipsam aliquid tenetur! Cum unde
                  praesentium dolores fugit tempora vitae possimus architecto
                  totam soluta!
                </p>
              </div>
            </div>

            <div className="w-full sm:w-1/2 lg:w-1/2 px-4 m-auto my-8">
              <div className="overflow-hidden h-full relative">
                <h1 className="bg-gray-800 p-5 w-full text-[20px] text-white font-bold">
                  HTML, CSS
                </h1>
                <span className="w-[90%] bg-[#55e6a5] h-[6px]  absolute bottom-0"></span>
              </div>
            </div>

            <div className="w-full sm:w-1/2 lg:w-1/2 px-4 m-auto my-8">
              <div className="overflow-hidden h-full relative">
                <h1 className="bg-gray-800 p-5 w-full text-[20px] text-white font-bold">
                  BOOTSTRAP
                </h1>
                <span className="w-[85%] bg-[#55e6a5] h-[6px]  absolute bottom-0"></span>
              </div>
            </div>

            <div className="w-full sm:w-1/2 lg:w-1/2 px-4 m-auto my-8">
              <div className="overflow-hidden h-full relative">
                <h1 className="bg-gray-800 p-5 w-full text-[20px] text-white font-bold">
                  JAVASCRIPT
                </h1>
                <span className="w-[70%] bg-[#55e6a5] h-[6px]  absolute bottom-0"></span>
              </div>
            </div>

            <div className="w-full sm:w-1/2 lg:w-1/2 px-4 m-auto my-8">
              <div className="overflow-hidden h-full relative">
                <h1 className="bg-gray-800 p-5 w-full text-[20px] text-white font-bold">
                  TAILWIND
                </h1>
                <span className="w-[75%] bg-[#55e6a5] h-[6px]  absolute bottom-0"></span>
              </div>
            </div>

            <div className="w-full sm:w-1/2 lg:w-1/2 px-4 m-auto my-8">
              <div className="overflow-hidden h-full relative">
                <h1 className="bg-gray-800 p-5 w-full text-[20px] text-white font-bold">
                  REACT JS
                </h1>
                <span className="w-[60%] bg-[#55e6a5] h-[6px]  absolute bottom-0"></span>
              </div>
            </div>

            <div className="w-full sm:w-1/2 lg:w-1/2 px-4 m-auto my-8">
              <div className="overflow-hidden h-full relative">
                <h1 className="bg-gray-800 p-5 w-full text-[20px] text-white font-bold">
                  TYPESCRIPT
                </h1>
                <span className="w-[60%] bg-[#55e6a5] h-[6px]  absolute bottom-0"></span>
              </div>
            </div>

            <div className="w-full sm:w-1/2 lg:w-1/2 px-4 m-auto my-8">
              <div className="overflow-hidden h-full relative">
                <h1 className="bg-gray-800 p-5 w-full text-[20px] text-white font-bold">
                  NEXT JS
                </h1>
                <span className="w-[60%] bg-[#55e6a5] h-[6px]  absolute bottom-0"></span>
              </div>
            </div>

            <div className="w-full sm:w-1/2 lg:w-1/2 px-4 m-auto my-8">
              <div className="overflow-hidden h-full relative">
                <h1 className="bg-gray-800 p-5 w-full text-[20px] text-white font-bold">
                  WORDPRESS
                </h1>
                <span className="w-[80%] bg-[#55e6a5] h-[6px]  absolute bottom-0"></span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default EducationAndSkillSection;
