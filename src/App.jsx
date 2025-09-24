import React from 'react';
import { useState } from 'react';
import logo from './assets/logo.png';
import developer from "./assets/developer.jpg"
import phone from "./assets/phone.jpg"
import learn from "./assets/learn.jpg"
import developer2 from "./assets/developer2.jpg"
import learn2 from "./assets/learn2.jpg"
import { PiCaretDownBold, PiCaretUpBold } from "react-icons/pi";
import { IoBarChartSharp, IoCalendarNumberSharp } from "react-icons/io5";
import { GiDiamondTrophy } from "react-icons/gi";
import { MdOutlinePhoneIphone } from "react-icons/md";
import { FiSearch } from "react-icons/fi";
import AccordionSelect from './components/AccordionSelect';
import NavAccordion from './components/NavAccordion';
import RecommendationSection from './containers/RecommendationSection';
import TutorSection from './containers/TutorSection';
import SkillsSection from './containers/SkillsSection';
import TestimonySection from './containers/TestimonySection';
import FooterSection from './containers/FooterSection';
import ContactSection from './containers/ContactSection';
function App() {
  const [isOpen, setIsOpen] = React.useState(false);
  const levelData = {
    placeholder: "Level",
    list: ["Beginner", "Intermediate", "Advanced", "Professional", "Expert"]
  };

  const categoryData = {
    placeholder: "Category",
    list: ["Web Dev", "Data Science", "Design", "Marketing", "Business", "Health & Fitness"]
  }

  const courseData = {
    placeholder: "Course",
    list: ["Web Dev", "Data Science", "Machine Learning", "UI/UX Design", "E-Marketing"]
  };

  const crumbList = ["For You", "Design", "Business", "Data", "Communiction", "Language"]
  const toggleIsOpen = () => setIsOpen(prev => !prev);

  return (
    <div className=''>
      <section className='sky-bg m-4 rounded-2xl p-4 '>
        <div>
          <div className='flex justify-center'>
            <nav className='flex justify-center gap-x-44 items-center w-fit bg-white p-2 px-4 rounded-xl shadow-lg'>
              <div className='flex items-center space-x-2'>
                <div className='bg-[#e8f058] rounded-lg flex items-center justify-center'>
                  <img className='w-12 h-12' src={logo} alt="" />
                </div>
                <p className='text-2xl font-bold text-neutral-700'>
                  Vidamy
                </p>
              </div>
              <div>
                <ul className='flex items-center space-x-10 text-lg text-neutral-500 font-medium font-open-sans'>
                  <NavAccordion data={courseData} />
                  <NavAccordion data={categoryData} />
                  <li>For Teams</li>
                  <li>Pricing</li>
                  <li>About Us</li>
                </ul>
              </div>
              <div>
                <button className='bg-neutral-800 text-neutral-300 py-3 px-6 rounded-full text-lg flex items-center gap-x-1 font-lato'>
                  <MdOutlinePhoneIphone className='text-2xl' />
                  <p>Get the app</p>
                </button>
              </div>
            </nav>
          </div>
        </div>
        <div>
          <div className='flex flex-col items-center justify-center text-center space-y-8 p-8 py-32'>
            <div className='bg-white p-1 text-sm px-3 font-semibold text-neutral-600 rounded-lg shadow-lg font-montserrat'>
              <p>Trusted by 50k+ learners</p>
            </div>
            <div className='text-8xl text-neutral-800 tracking-tighter font-open-sans'>
              <p>Upgrade Your Skills to</p>

              <div className='flex items-center'>
                <p>
                  Unlock
                </p>

                <div className='relative text-neutral-700 text-5xl w-[250px] flex justify-center h-20 mx-1'>
                  <div className='bg-[#e8f058] w-20 h-20 rounded-2xl border-neutral-100 border-3 shadow-xl flex items-center justify-center absolute top-2 z-0 -rotate-3 left-[25px]'>
                    <IoBarChartSharp />
                  </div>
                  <div className='bg-[#e8f058] w-20 h-20 rounded-2xl border-neutral-100 border-3 shadow-xl flex items-center justify-center absolute top-2 left-[90px] z-10 rotate-3'>
                    <IoCalendarNumberSharp />
                  </div>
                  <div className='bg-[#e8f058] w-20 h-20 rounded-2xl border-neutral-100 border-3 shadow-xl flex items-center justify-center absolute top-2 z-20 left-[150px] -rotate-12'>
                    <GiDiamondTrophy />
                  </div>
                </div>
                <p>
                  New Opportunities!
                </p>
              </div>


            </div>
            <div className='text-2xl text-neutral-600 font-open-sans'>
              <p>Join thousands of learners turning education into achievements with gamified course and expert-led content.</p>
            </div>
            <div>
              <button className='bg-neutral-800 text-neutral-300 py-4 px-8 rounded-full text-lg flex items-center gap-x-1 font-lato'>
                <p>Start Learning Free</p>
              </button>
            </div>
          </div>
        </div>

        <div className='mx-16 p-8 bg-neutral-100 rounded-2xl  shadow-lg'>
          <p className='font-semibold text-xl font-inter text-neutral-600'>Find your perfect course</p>
          <div className='flex items-center justify-between mt-4 gap-x-4'>
            <div className='p-3 px-6 rounded-full w-min bg-neutral-200 border-neutral-300 border-2 flex items-center gap-x-3 text-xl'>
              <button>
                <FiSearch className='text-2xl text-neutral-500' />
              </button>
              <input type='text' className='w-[930px] placeholder:text-neutral-400 focus:outline-none text-neutral-700 font-lato' placeholder='Search for courses, topics or skills...' />
            </div>
            <AccordionSelect data={levelData} />
            <AccordionSelect data={categoryData} />
            <button className='p-4 px-8 bg-neutral-800 text-neutral-300 rounded-full'>Find Course</button>
          </div>
          <div className='mt-4 flex items-center gap-x-3 font-montserrat text-neutral-800'>
            <p className='font-semibold font-inter text-lg'>Popular searches:</p>
            <button className='ml-2 rounded-full cursor-pointer bg-neutral-200 border-neutral-300 border-2 font-montserrat font-semibold text-neutral-600 p-1 px-5'>UI Designs</button>
            <button className='rounded-full cursor-pointer bg-neutral-200 border-neutral-300 border-2 font-montserrat font-semibold text-neutral-600 p-1 px-5'>Social Media</button>
            <button className='rounded-full cursor-pointer bg-neutral-200 border-neutral-300 border-2 font-montserrat font-semibold text-neutral-600 p-1 px-5'>Digital Marketing</button>
            <button className='rounded-full cursor-pointer bg-neutral-200 border-neutral-300 border-2 font-montserrat font-semibold text-neutral-600 p-1 px-5'>Public Speaking</button>
          </div>
        </div>
      </section>
      <RecommendationSection crumbList={crumbList} />
      <TutorSection/>
      <SkillsSection/>
      <TestimonySection/>
      <ContactSection/>
      <FooterSection/>
    </div>
  );
}

export default App;