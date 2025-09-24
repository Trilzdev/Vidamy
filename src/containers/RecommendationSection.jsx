import { useRef, useState } from 'react';
import developer from '../assets/developer.jpg';
import phone from '../assets/phone.jpg';
import developer2 from '../assets/developer2.jpg';
import learn2 from '../assets/learn2.jpg';
import { FaArrowRightLong, FaArrowLeftLong } from "react-icons/fa6";

function RecommendationSection({ crumbList }) {
  const scrollRef = useRef(null);
  const [isAtStart, setIsAtStart] = useState(true);
  const [isAtEnd, setIsAtEnd] = useState(false);

  const scrollToEnd = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({
        left: scrollRef.current.scrollWidth,
        behavior: 'smooth',
      });
    }
  };

  const scrollToStart = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({
        left: 0,
        behavior: 'smooth',
      });
    }
  };

  const handleScroll = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      setIsAtStart(scrollLeft === 0);
      setIsAtEnd(Math.ceil(scrollLeft + clientWidth) >= scrollWidth);
    }
  };

  return (
    <section>
      <div className='h-[100vh] mt-32 mb-48'>
        <p className='text-8xl mb-6 text-neutral-800 text-center tracking-tighter font-open-sans'>
          Recommended Learning Paths <br /> Tailored to You
        </p>
        <p className='text-2xl mb-16 text-neutral-600 font-open-sans text-center'>
          Curated courses based on your interests, activity, and trending topics.
        </p>

        <div className='flex items-center mb-8 gap-x-3 ml-30 '>
          {crumbList.map((item, index) => (
            <div key={index}>
              <button className='p-3 px-6 rounded-full font-semibold font-montserrat text-neutral-600 bg-neutral-200'>
                {item}
              </button>
            </div>
          ))}
          <p className='font-montserrat font-semibold px-1 text-neutral-600'>More +</p>

          {/* Go to Beginning Button */}
          
          </div>

        {/* Scrollable Cards */}
        <div
          ref={scrollRef}
          onScroll={handleScroll}
          className='flex ml-30 justify-between overflow-x-auto scrollbar-hide gap-x-8 pr-16 scroll-smooth'
        >
          {/* BEGINNER */}
          <div className='group relative flex items-center justify-center min-w-[520px] aspect-[4/4] rounded-2xl overflow-hidden font-montserrat'>
            <img src={developer} alt="" className='group-hover:scale-110 transition-all duration-800 ease-out group-hover:brightness-75' />
            <p className='absolute z-20 flex items-center gap-2 bg-[#ffffffab] backdrop-blur-[2px] border border-neutral-200 p-2 px-5 top-5 left-5 rounded-full'>
              <div className='w-2 h-2 rounded-full bg-green-500'></div>Beginner
            </p>
            <div className='absolute z-10 top-0 flex items-end left-0 w-full h-full bg-gradient-to-t from-neutral-900 to-neutral p-4 pl-8 pb-10'>
              <div>
                <p className='text-2xl font-montserrat font-semibold translate-y-16 delay-75 group-hover:translate-y-0 duration-300 transition-all text-right text-neutral-100'>
                  Mobile App Basics
                </p>
                <p className='text-right text-neutral-300 translate-y-16 delay-75 group-hover:translate-y-0 duration-300 transition-all font-inter text-xl'>
                  Start your learning journey with foundational knowledge of mobile app design and development. A perfect entry point for beginners curious about how apps are built and function in the digital world.
                </p>
                <button className='p-3 px-6 transition-all translate-y-20 delay-75 cursor-pointer group-hover:translate-y-0 hover:-translate-y-2 duration-300 rounded-full bg-[#e8f058] group-hover:visible float-right mt-4 invisible'>
                  Get Started
                </button>
              </div>
            </div>
          </div>

          {/* INTERMEDIATE */}
          <div className='group relative flex items-center justify-center min-w-[520px] aspect-[4/4] rounded-2xl overflow-hidden font-montserrat'>
            <img src={phone} alt="" className='group-hover:scale-110 transition-all duration-800 ease-out group-hover:brightness-75' />
            <p className='absolute z-20 flex items-center gap-2 bg-[#ffffffab] backdrop-blur-[2px] border border-neutral-200 p-2 px-5 top-5 left-5 rounded-full'>
              <div className='w-2 h-2 rounded-full bg-amber-500'></div>Intermediate
            </p>
            <div className='absolute z-10 top-0 flex items-end left-0 w-full h-full bg-gradient-to-t from-neutral-900 to-neutral p-4 pl-8 pb-10'>
              <div>
                <p className='text-2xl font-montserrat font-semibold translate-y-16 delay-75 group-hover:translate-y-0 duration-300 transition-all text-right text-neutral-100'>
                  Coding & Development
                </p>
                <p className='text-right text-neutral-300 translate-y-16 delay-75 group-hover:translate-y-0 duration-300 transition-all font-inter text-xl'>
                  Build on your existing programming knowledge with intermediate-level coding challenges and projects. Perfect for those ready to take their skills beyond the basics and start creating real-world applications.
                </p>
                <button className='p-3 px-6 transition-all translate-y-20 delay-75 cursor-pointer group-hover:translate-y-0 hover:-translate-y-2 duration-300 rounded-full bg-[#e8f058] group-hover:visible float-right mt-4 invisible'>
                  Get Started
                </button>
              </div>
            </div>
          </div>

          {/* PRO */}
          <div className='group relative flex items-center justify-center min-w-[520px] aspect-[4/4] rounded-2xl overflow-hidden font-montserrat'>
            <img src={learn2} alt="" className='group-hover:scale-110 transition-all duration-800 ease-out group-hover:brightness-75' />
            <p className='absolute z-20 flex items-center gap-2 bg-[#ffffffab] backdrop-blur-[2px] border border-neutral-200 p-2 px-5 top-5 left-5 rounded-full'>
              <div className='w-2 h-2 rounded-full bg-red-500'></div>Professional
            </p>
            <div className='absolute z-10 top-0 flex items-end left-0 w-full h-full bg-gradient-to-t from-neutral-900 to-neutral p-4 pl-8 pb-10'>
              <div>
                <p className='text-2xl font-montserrat font-semibold translate-y-16 delay-75 group-hover:translate-y-0 duration-300 transition-all text-right text-neutral-100'>
                  Design Mastery
                </p>
                <p className='text-right text-neutral-300 translate-y-16 delay-75 group-hover:translate-y-0 duration-300 transition-all font-inter text-xl'>
                  Elevate your design career with expert-level training in typography, layout, and visual storytelling. This path is ideal for seasoned professionals aiming to refine their creative edge and deliver top-tier design solutions.
                </p>
                <button className='p-3 px-6 transition-all translate-y-20 delay-75 cursor-pointer group-hover:translate-y-0 hover:-translate-y-2 duration-300 rounded-full bg-[#e8f058] group-hover:visible float-right mt-4 invisible'>
                  Get Started
                </button>
              </div>
            </div>
          </div>

          {/* EXPERT */}
          <div className='group relative flex items-center justify-center min-w-[520px] aspect-[4/4] rounded-2xl overflow-hidden font-montserrat'>
            <img src={developer2} alt="" className='group-hover:scale-110 transition-all duration-800 ease-out group-hover:brightness-75' />
            <p className='absolute z-20 flex items-center gap-2 bg-[#ffffffab] backdrop-blur-[2px] border border-neutral-200 p-2 px-5 top-5 left-5 rounded-full'>
              <div className='w-2 h-2 rounded-full bg-blue-500'></div>Expert
            </p>
            <div className='absolute z-10 top-0 flex items-end left-0 w-full h-full bg-gradient-to-t from-neutral-900 to-neutral p-4 pl-8 pb-10'>
              <div>
                <p className='text-2xl font-montserrat font-semibold translate-y-16 delay-75 group-hover:translate-y-0 duration-300 transition-all text-right text-neutral-100'>
                  Advanced Tech Leadership
                </p>
                <p className='text-right text-neutral-300 translate-y-16 delay-75 group-hover:translate-y-0 duration-300 transition-all font-inter text-xl'>
                  Designed for top-tier professionals, this path unlocks elite-level mastery in your field. Dive into complex systems, lead innovations, and shape the future with authority and precision.
                </p>
                <button className='p-3 px-6 transition-all translate-y-20 delay-75 cursor-pointer group-hover:translate-y-0 hover:-translate-y-2 duration-300 rounded-full bg-[#e8f058] group-hover:visible float-right mt-4 invisible'>
                  Get Started
                </button>
              </div>
            </div>
          </div>
        </div>
        <div className=' flex ml-32 mt-8'>
          <button
            onClick={scrollToStart}
            disabled={isAtStart}
            className={`flex items-center justify-center px-16 py-4 rounded-full font-semibold transition-all duration-300 mr-3
              ${isAtStart
                ? 'bg-neutral-300 text-neutral-500 cursor-not-allowed'
                : 'bg-neutral-900 text-white cursor-pointer hover:bg-neutral-700'
              }`}
          >
            <FaArrowLeftLong />
          </button>

          {/* Go to End Button */}
          <button
            onClick={scrollToEnd}
            disabled={isAtEnd}
            className={`flex items-center justify-center px-16 py-4 rounded-full font-semibold transition-all duration-300
              ${isAtEnd
                ? 'bg-neutral-300 text-neutral-500 cursor-not-allowed'
                : 'bg-neutral-900 text-white cursor-pointer hover:bg-neutral-700'
              }`}
          >
            <FaArrowRightLong />
          </button>
        </div>

      </div>
    </section>
  );
}

export default RecommendationSection;
