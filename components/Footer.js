import React from "react";
import { FaMapLocationDot } from "react-icons/fa6";
import { MdOutlinePhoneAndroid } from "react-icons/md";
import { IoMdMail } from "react-icons/io";

function Footer() {
  return (
    <>
      <div id="contact" className="bg-[#121212] pt-32 pb-4">
        <div className="mx-auto w-[80%] ">
          <div className="flex justify-between pb-12">
            <div className="w-full sm:w-1/2 lg:w-1/3 flex justify-center items-center gap-3 text-white">
              <div className="bg-[#55e6a5] text-[#121212] rounded-full p-6 text-center text-5xl flex m-auto items-center">
                <FaMapLocationDot />
              </div>
              <div>
                <h2 className="text-[28px] font-extrabold">Address</h2>
                <p className="text-[17px] text-[#ffffff92]">
                 Scheme-33 Karachi 
                </p>
              </div>
            </div>
            <div className="w-full sm:w-1/2 lg:w-1/3 flex justify-center items-center gap-3 text-white">
              <div className="bg-[#55e6a5] text-[#121212] rounded-full p-6 text-center text-5xl flex m-auto items-center">
                <MdOutlinePhoneAndroid />
              </div>
              <div>
                <h2 className="text-[28px] font-extrabold">Phone</h2>
                <p className="text-[17px] text-[#ffffff92]">+92 3492892257</p>
              </div>
            </div>
            <div className="w-full sm:w-1/2 lg:w-1/3 flex justify-center items-center gap-3 text-white">
              <div className="bg-[#55e6a5] text-[#121212] rounded-full p-6 text-center text-5xl flex m-auto items-center">
                <IoMdMail />
              </div>
              <div>
                <h2 className="text-[28px] font-extrabold">Send Me an Email</h2>
                <p className="text-[17px] text-[#ffffff92]">
                  syedafatima7294@gmail.com
                </p>
              </div>
            </div>
          </div>
          <div className="border-t-1 pt-5 border-[#333] text-center text-white text-[16px]">
            <p>Copyright © 2026 Created by <span className="text-[#ffcc15]">Syeda Fatima</span> . All rights reserved</p>
          </div>
        </div>
      </div>
    </>
  );
}

export default Footer;
