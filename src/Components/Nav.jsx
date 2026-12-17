import React from 'react'
import { FaReact } from "react-icons/fa6";
import { IoMdHome } from "react-icons/io";
import { IoMdSunny } from "react-icons/io";
import { FaToggleOn } from "react-icons/fa";
import { TbMoonFilled } from "react-icons/tb";
import { IoPersonSharp } from "react-icons/io5";
import { IoGrid } from "react-icons/io5";
import { IoMailSharp } from "react-icons/io5";


function Nav() {
  return (
    <div class="flex mt-2 mb-1">
      <FaReact class="ml-6 h-8 w-8 text-sky-500"/>
      <h1 class="ml-2 text-lg font-bold text-blue-700">My Dashboard</h1>
      <IoMdHome class="ml-40 mt-1"/>
      <a class="ml-2 cursor-pointer">Home</a>
      <IoPersonSharp class="ml-24 mt-1" />
      <a class="ml-2 cursor-pointer">About</a>
      <IoGrid class="ml-24 mt-1"/>
      <a class="ml-2 cursor-pointer">Projects</a>
      <IoMailSharp class="ml-24 mt-1"/>
      <a class="ml-2 cursor-pointer">Contact</a>
      <div class="flex border rounded-2xl pt-1.5  ml-24">
      <IoMdSunny class=" text-amber-600 pl-1 h-5 w-5"/>
      <FaToggleOn class=" w-9 h-5 text-blue-800"/>
      <TbMoonFilled class="text-slate-500  pr-1 h-5 w-5 rotate-y-180"/>
      </div>
    </div>
  )
}

export default Nav
