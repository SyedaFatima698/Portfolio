import React from "react";
import { FaMapLocationDot } from "react-icons/fa6";
import { MdOutlinePhoneAndroid } from "react-icons/md";
import { IoMdMail } from "react-icons/io";

function Footer() {
  return (
    <>
      <div id="contact" className="bg-[#121212] pt-20 sm:pt-24 lg:pt-32 pb-6">
        <div className="mx-auto w-[90%] sm:w-[85%] lg:w-[80%]">
          {/* Grid instead of flex */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 pb-12">
            {/* Address */}
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 text-white text-center sm:text-left">
              <div className="bg-[#55e6a5] text-[#121212] rounded-full p-5 text-3xl flex items-center justify-center">
                <FaMapLocationDot />
              </div>
              <div>
                <h2 className="text-[22px] sm:text-[24px] lg:text-[28px] font-extrabold">
                  Address
                </h2>
                <p className="text-[15px] sm:text-[16px] text-[#ffffff92]">
                  Scheme-33 Karachi
                </p>
              </div>
            </div>

            {/* Phone */}
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 text-white text-center sm:text-left">
              <div className="bg-[#55e6a5] text-[#121212] rounded-full p-5 text-3xl flex items-center justify-center">
                <MdOutlinePhoneAndroid />
              </div>
              <div>
                <h2 className="text-[22px] sm:text-[24px] lg:text-[28px] font-extrabold">
                  Phone
                </h2>
                <p className="text-[15px] sm:text-[16px] text-[#ffffff92]">
                  +92 3492892257
                </p>
              </div>
            </div>

            {/* Email */}
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 text-white text-center sm:text-left">
              <div className="bg-[#55e6a5] text-[#121212] rounded-full p-5 text-3xl flex items-center justify-center">
                <IoMdMail />
              </div>
              <div>
                <h2 className="text-[22px] sm:text-[24px] lg:text-[28px] font-extrabold">
                  Send Email
                </h2>
                <p className="text-[15px] sm:text-[16px] text-[#ffffff92] break-all">
                  syedafatima7294@gmail.com
                </p>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="border-t pt-5 border-[#333] text-center text-white text-[14px] sm:text-[16px]">
            <p>
              Copyright © 2026 Created by{" "}
              <span className="text-[#ffcc15]">Syeda Fatima</span>. All rights
              reserved
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

export default Footer;
