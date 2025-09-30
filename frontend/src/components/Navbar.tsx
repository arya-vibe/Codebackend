import React from "react";
import Avatar from "./Avatar";
import { FiBell, FiSettings } from "react-icons/fi";
import userImage from "../assets/image.jpg"; 

const Navbar: React.FC = () => {
  return (
    <nav
      style={{ fontFamily: "'PT Sans', sans-serif", color: "gray" }}
      className="relative w-full h-20 flex items-center justify-between px-6 py-2 shadow-md 
                 rounded-bl-[30px] rounded-br-[30px] overflow-hidden
                 [clip-path:polygon(0%_0%,100%_0%,98%_100%,2%_100%)] bg-[#19376D]"
    >
      {/* Left section */}
      <div className="flex items-center space-x-3">
        <Avatar
          src={userImage}       
          alt="User"
          name="Jane Doe"
          size="md"
          className="ml-5"
        />
        <h1 className="text-white text-[25px]">Vibe Connect</h1>
      </div>

      {/* Right section */}
      <div className="flex items-center space-x-5 text-white mr-10">
        <FiBell className="w-6 h-10  cursor-pointer hover:opacity-80" />
        <FiSettings className="w-6 h-10 cursor-pointer hover:opacity-80" />
      </div>
    </nav>
  );
};

export default Navbar;
