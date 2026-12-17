import React from 'react'
import profile from '../../public/profile.png'
import { FaHeart } from "react-icons/fa";
import { GiGraduateCap } from "react-icons/gi";
import { MdWavingHand } from "react-icons/md";
import { BsCalendarDateFill } from "react-icons/bs";
import { IoPersonSharp } from "react-icons/io5";
import { GoDotFill } from "react-icons/go";

function Hero() {
  return (
    <div class="flex justify-center items-center pt-12 pb-12 ">
    <div class=" text-center bg-white h-80 w-[400px] rounded-2xl">
    
      <div class="flex justify-center items-center rounded-full bg-green-200 text-green-700 w-18 absolute right-[540px] top-52">
        <div><GoDotFill class="text-green-700"/></div>Active</div>
      <div class="flex justify-center items-center bg-gradient-to-l from-purple-500 via-pink-500 to-blue-500 rounded-full w-30 h-30 ml-36 mt-4">
        <div class="bg-white rounded-full p-0.5 flex justify-center items-center">
      <img src={profile} alt="profile" class="h-28 w-28 rounded-full"/>
      </div>
      </div>
      <h1 class="text-2xl font-bold mt-4">Mandeep kaur</h1>
      <div class="flex  justify-center items-center mt-2">
      <GiGraduateCap class="h-5  w-5 rotate-y-180 "/>
      <p class="font-medium">Course:</p>
      <p class="ml-1 font-bold text-purple-800">React JS</p>
      </div>
      <div class="flex mt-2.5">
      <div class="flex justify-center items-center ml-4 rounded-lg bg-gradient-to-l from-purple-700 to-blue-700 text-amber-400 h-8 w-28">
      <MdWavingHand class="rotate-y-180"/>
      <div class="text-white text-sm ml-2 ">Say Hello</div>
      </div>
      <div class="flex justify-center items-center ml-3 rounded-lg h-8 w-36 border-2 border-blue-900">
      <BsCalendarDateFill class=" text-blue-700 ml-2"/>
      <div class="text-blue-700 font-bold ml-0.5 p-1">Show Details</div>
      </div>
      <div class="flex justify-center items-center ml-3 h-8 w-28 rounded-lg bg-gradient-to-l from-blue-700 to-blue-400 mr-4">
      <IoPersonSharp class="text-white"/>
      <div class="text-white ml-2">Follow</div>
      </div>
      </div>
      <hr class="mt-6"/>
      <div class="flex justify-center items-center mt-1">
      <p>Designed with</p>
      <FaHeart class="text-red-600 ml-1.5"/>
      <p class="text-purple-700 font-bold ml-1.5">React</p>
      </div>
    </div>
    </div>
  )
}

export default Hero