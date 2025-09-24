import { MdOutlineDeveloperMode } from "react-icons/md";
import { MdArrowOutward } from "react-icons/md";
import { SiGoogleanalytics } from "react-icons/si";
import { RiPaintBrushFill } from "react-icons/ri";
import { SiAdobeindesign } from "react-icons/si";
import { FaNetworkWired } from "react-icons/fa6";

import SkillsCard from "../components/SkillsCard";
import { useState } from "react";
import { useEffect } from "react";
import { BiCaretDown, BiCaretDownCircle, BiCaretUp } from "react-icons/bi";

function SkillsSection() {
    const [currentCard, setCurrentCard] = useState(0)
    const [isHidden, setIsHidden] = useState(6);
    const [isOpen, setIsOpen] = useState(true);
    const toggleIsHidden = () => {
        setIsHidden(prev => prev === 6 ? 12 : 6);
        setIsOpen(prev => !prev);
    }

    const skills = [
        {
            title: "Web Development",
            writeup: "Learn to build responsive websites and web applications using HTML, CSS, JavaScript, and popular frameworks like React and Angular.",
            icon: <MdOutlineDeveloperMode className="scale-150" />
        },
        {
            title: "Business & Marketing",
            writeup: "Develop skills in branding, digital marketing and strategy to grow your business or career.",
            icon: <MdArrowOutward className="scale-150" />
        },
        {
            title: "Data & Analytics",
            writeup: "Gain hand-on-skills in data analysis, visualization, and tools like Excel, SQL, and Python.",
            icon: <SiGoogleanalytics className="scale-150" />
        },
        {
            title: "Creative & Digital Art",
            writeup: "Explore digital illustration, animation and motion design to express your creativity through art.",
            icon: <RiPaintBrushFill className="scale-150" />
        },
        {
            title: "Graphic Design",
            writeup: "Master design principles, typography, and software like Adobe Photoshop and Illustrator to create stunning visuals.",
            icon: <SiAdobeindesign className="scale-150" />
        },
        {
            title: "Tech & Development",
            writeup: "Master web and app development with practical coding skills in frontend and backend technologies.",
            icon: <FaNetworkWired className="scale-150" />
        },
        {
            title: "Cybersecurity",
            writeup: "Understand the fundamentals of cybersecurity, risk management, and how to protect systems and data from threats.",
            icon: <FaNetworkWired className="scale-150 rotate-90" />
        },
        {
            title: "UI/UX Design",
            writeup: "Learn user interface and user experience design to create intuitive, user-friendly digital products.",
            icon: <RiPaintBrushFill className="scale-150 rotate-45" />
        },
        {
            title: "Mobile App Development",
            writeup: "Build native and cross-platform mobile apps using tools like React Native and Flutter.",
            icon: <MdOutlineDeveloperMode className="scale-150 rotate-180" />
        },
        {
            title: "Cloud Computing",
            writeup: "Explore cloud platforms like AWS, Azure, and Google Cloud to deploy and manage scalable applications.",
            icon: <SiGoogleanalytics className="scale-150 rotate-180" />
        },
        {
            title: "Project Management",
            writeup: "Master project planning, agile methodologies, and collaboration tools to lead successful teams.",
            icon: <MdArrowOutward className="scale-150 rotate-90" />
        },
        {
            title: "Video Production",
            writeup: "Learn video editing, production techniques, and storytelling to create engaging video content.",
            icon: <SiAdobeindesign className="scale-150 rotate-180" />
        }
    ]
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentCard(prev => (prev + 1) % isHidden);
        }, 2000);
        return () => clearInterval(interval);
    }, [isHidden]);


    return (
        <section className="skills-section mb-32">
            <div className='text-neutral-800'>
                <p className='text-7xl mb-6 text-neutral-800 text-center tracking-tighter font-open-sans'> Find the Right Skills for You</p>
                <p className='text-xl mb-16 text-neutral-600 font-open-sans text-center'>Choose from a growing library of courses across in-demand fields.</p>
            </div>
            <div className="mx-28 flex flex-wrap items-center justify-center gap-8">
                {
                    skills.map((skill, index) => (
                        <SkillsCard
                            hidden={index > 5 && isOpen}
                            active={index === currentCard}
                            key={index}
                            title={skill.title}
                            writeup={skill.writeup}
                            icon={skill.icon}
                        />
                    ))
                }
            </div>
            <div className="flex items-center justify-center mt-4 text-2xl text-neutral-400 hover:text-neutral-700 duration-200 font-lato ">
                <button onClick={toggleIsHidden} className=" flex items-center justify-center gap-x-2 text-2xl cursor-pointer">
                    <p className={isOpen?'':'hidden'}>Show more</p>
                    <BiCaretDown className={isOpen?'':'hidden'} />
                    <p className={isOpen?'hidden':'text-neutral-700'}>Show less</p>
                    <BiCaretUp className={isOpen?'hidden':'text-neutral-700'} />
                </button>
            </div>
        </section>
    );
}

export default SkillsSection