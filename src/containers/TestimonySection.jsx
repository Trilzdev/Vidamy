import { BiSolidStar, BiStar } from 'react-icons/bi'
import student from '../assets/student.jpg'
import student2 from '../assets/student2.jpg'
import student3 from '../assets/student3.jpg'
import student4 from '../assets/student4.jpg'
import TestimonyCard from '../components/TestimonyCard'
import { useRef, useState } from 'react'
import { FaArrowLeftLong, FaArrowRightLong } from 'react-icons/fa6'
function TestimonySection() {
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
    const testimonies = [
        {
            img: student,
            name: "Emily Carter",
            text: `"This platform has completely transformed how I approach learning. The lessons are engaging, and I love being able to study whenever it fits my schedule."`,
            stars: 4.5,
        },
        {
            img: student2,
            name: "Chloe Harris",
            text: `"I’ve tried other online courses before, but this is on another level. The instructors are supportive, and the community really motivates me to keep going."`,
            stars: 5,
        },
        {
            img: student3,
            name: "Aisha Bello",
            text: `"Since joining, I’ve earned two certifications and landed a better job. The investment in my learning was worth every penny."`,
            stars: 4.8,
        },
        {
            img: student4,
            name: "Michael Adewale",
            text: `"As a working professional, flexibility is everything. The clear explanations and practical examples make it easy to apply what I learn immediately."`,
            stars: 4.6,
        },
    ];
    return (
        <>
            <section className="h-dvh">
                <div
                    ref={scrollRef}
                    onScroll={handleScroll}
                    className=" flex ml-32 overflow-hidden">
                    <div className="gap-x-8 flex mr-32">
                        <div className="w-[630px] rounded-2xl h-[570px]">
                            <p className='text-5xl font-open-sans text-neutral-800 mt-36 mb-4 mr-8'>See How Our Students Are Changing Their Lives</p>
                            <p className='text-2xl text-neutral-600'>Every journey starts with a single step. For our learners, that step was mastering in-demand digital skills. From landing their first remote jobs to building thriving businesses, their stories prove that with the right guidance, success is within reach. These are their experiences in their own words.</p>
                        </div>
                        {testimonies.map((item, index) => (
                            <TestimonyCard key={index} image={item.img} testimony={item.text} rating={item.stars} name={item.name} />
                        ))}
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
            </section>
        </>
    )
}
export default TestimonySection;