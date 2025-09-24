import React from 'react';
import tutor from '../assets/tutor.jpg';
import tutor2 from '../assets/tutor2.jpg';
import tutor3 from '../assets/tutor3.jpg';
import tutor4 from '../assets/tutor4.jpg';
import { VscVerifiedFilled } from "react-icons/vsc";
import { FaStar } from "react-icons/fa";

function TutorSection(){
    return (
        <section className='mt-34 min-h-dvh'>
            <div className='text-neutral-800'>
                <p className='text-7xl mb-6 text-neutral-800 text-center tracking-tighter font-open-sans'> Meet Your Expert Tutors</p>
                <p className='text-xl mb-16 text-neutral-600 font-open-sans text-center'>Learn directly from industry professionals with years of experience and proven success in their fields.</p>
            </div>
            <div className='mx-28 flex items-center justify-between '>
                <div className='w-[400px] shadow-2xl rounded-3xl relative aspect-[9/13] overflow-hidden'>
                    <img src={tutor} className='w-full' alt=""/>
                    <div className='absolute bottom-0 left-0 w-full h-96 flex flex-col justify-end pb-8 px-8 text-center from-transparent to-neutral-900 bg-gradient-to-b'>
                        <p className='text-neutral-200 text-xl text-inter flex gap-x-2 items-center text-left'>Dareq Boris<VscVerifiedFilled className='text-blue-400'/></p>
                        <div className='text-neutral-300 mt-1 mb-3 font-lato text-md flex items-center gap-x-2'>
                            <p className='text-sm'>Lead Full-Stack Developer</p>
                            <p className='text-neutral-500'>|</p>
                            <p className='text-sm'>5+ years of Experience</p>
                        </div>
                        <div className='flex items-center gap-x-5 '>
                            <p className='bg-[#e8f058] p-1 px-3 font-semibold font-lato text-neutral-600 rounded-full'>3 Courses</p>
                            <div className='text-orange-300 flex items-center gap-2'><FaStar className=''/> <p className='mt-1'>4.3</p> </div>
                        </div>
                    </div>
                </div>
                <div className='w-[400px] shadow-2xl rounded-3xl relative aspect-[9/13] overflow-hidden'>
                    <img src={tutor2} className='w-full' alt=""/>
                    <div className='absolute bottom-0 left-0 w-full h-96 flex flex-col justify-end pb-8 px-8 text-center from-transparent to-neutral-900 bg-gradient-to-b'>
                        <p className='text-neutral-200 text-xl text-inter flex gap-x-2 items-center text-left'>Matthew Jonas<VscVerifiedFilled className='text-blue-400'/></p>
                        <div className='text-neutral-300 mt-1 mb-3 font-lato text-md flex items-center gap-x-2'>
                            <p className='text-sm'>Data Analyst</p>
                            <p className='text-neutral-500'>|</p>
                            <p className='text-sm'>6+ years of Experience</p>
                        </div>
                        <div className='flex items-center gap-x-5 '>
                            <p className='bg-[#e8f058] p-1 px-3 font-semibold font-lato text-neutral-600 rounded-full'>4 Courses</p>
                            <div className='text-orange-300 flex items-center gap-2'><FaStar className=''/> <p className='mt-1'>4.7</p> </div>
                        </div>
                    </div>
                </div>
                <div className='w-[400px] shadow-2xl rounded-3xl relative aspect-[9/13] overflow-hidden'>
                    <img src={tutor3} className='w-full' alt=""/>
                    <div className='absolute bottom-0 left-0 w-full h-96 flex flex-col justify-end pb-8 px-8 text-center from-transparent to-neutral-900 bg-gradient-to-b'>
                        <p className='text-neutral-200 text-xl text-inter flex gap-x-2 items-center text-left'>Monique Andrew<VscVerifiedFilled className='text-blue-400'/></p>
                        <div className='text-neutral-300 mt-1 mb-3 font-lato text-md flex items-center gap-x-2'>
                            <p className='text-sm'>Lead UI/UX Designer</p>
                            <p className='text-neutral-500'>|</p>
                            <p className='text-sm'>3+ years of Experience</p>
                        </div>
                        <div className='flex items-center gap-x-5 '>
                            <p className='bg-[#e8f058] p-1 px-3 font-semibold font-lato text-neutral-600 rounded-full'>9 Courses</p>
                            <div className='text-orange-300 flex items-center gap-2'><FaStar className=''/> <p className='mt-1'>4.6</p> </div>
                        </div>
                    </div>
                </div>
                <div className='w-[400px] shadow-2xl rounded-3xl relative aspect-[9/13] overflow-hidden'>
                    <img src={tutor4} className='w-full' alt=""/>
                    <div className='absolute bottom-0 left-0 w-full h-96 flex flex-col justify-end pb-8 px-8 text-center from-transparent to-neutral-900 bg-gradient-to-b'>
                        <p className='text-neutral-200 text-xl text-inter flex gap-x-2 items-center text-left'>Nadya Ramadhani<VscVerifiedFilled className='text-blue-400'/></p>
                        <div className='text-neutral-300 mt-1 mb-3 font-lato text-md flex items-center gap-x-2'>
                            <p className='text-sm'>Lead Full-Stack Developer</p>
                            <p className='text-neutral-500'>|</p>
                            <p className='text-sm'>5+ years of Experience</p>
                        </div>
                        <div className='flex items-center gap-x-5 '>
                            <p className='bg-[#e8f058] p-1 px-3 font-semibold font-lato text-neutral-600 rounded-full'>4 Courses</p>
                            <div className='text-orange-300 flex items-center gap-2'><FaStar className=''/> <p className='mt-1'>4.4</p> </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
};

export default TutorSection;