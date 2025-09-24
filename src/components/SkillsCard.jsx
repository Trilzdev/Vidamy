import React from 'react';

const SkillsCard = ({ title, writeup, icon, active, hidden }) => {
    return (
        <div className={` w-[470px] duration-500 font-inter p-6 pr-7 rounded-2xl justify-between flex ${hidden?"hidden":""}  ${active ? "bg-neutral-800" : "bg-neutral-200"} flex-col h-64`}>
            <div className={`p-5 duration-500 ${active ? "bg-neutral-200" : "bg-[#e8f058]"} text-neutral-800 w-min h-min rounded-xl`}>
                {icon}
            </div>
            <div>
                <p className={`text-2xl duration-500 ${active ? 'text-neutral-100' : 'text-neutral-800'}`}>{title}</p>
                <p className={`mt-1 duration-500 ${active ? "text-neutral-500" : "text-neutral-700"}`}>{writeup}</p>
            </div>
        </div>
    );
};

export default SkillsCard;