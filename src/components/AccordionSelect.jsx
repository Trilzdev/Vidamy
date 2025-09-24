import React, { useState, useEffect, useRef } from 'react';
import { PiCaretDownBold } from 'react-icons/pi';

function AccordionSelect({ data }) {
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef(null);
    const [selectedItem, setSelectedItem] = useState(data.placeholder);
    const toggleIsOpen = () => setIsOpen(prev => !prev);

    const handleItemClick = (item) => {
        setIsOpen(false);
        setSelectedItem(item)
    }
    useEffect(() => {
            const handleClickOutside = (event) => {
                if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                    setIsOpen(false);
                }
            };
    
            document.addEventListener('mousedown', handleClickOutside);
            return () => {
                document.removeEventListener('mousedown', handleClickOutside);
            };
        }, []);

    // Helper to trim text to 12 characters
    const trimText = (text) => {
        if (typeof text !== 'string') return text;
        return text.length > 12 ? text.slice(0, 12) + "..." : text;
    };

    return (
        <div className='p-3 px-6 rounded-full relative bg-neutral-200 border-neutral-300 border-2 w-52 flex justify-between items-center' ref={dropdownRef}>
            <p className={` font-lato text-xl ${selectedItem == data.placeholder ? "text-neutral-400": "text-neutral-700"}`}>{trimText(selectedItem)}</p>
            <div onClick={toggleIsOpen} className={`bg-[#e8f058] cursor-pointer select-none shadow-lg group hover:bg-neutral-400 transition-colors ${isOpen ? "bg-neutral-600  text-neutral-200" : ""} absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-[10px] flex items-center justify-center`}>
                <PiCaretDownBold className={`  ${isOpen ? "rotate-180" : ""} transition-all duration-300  group-hover:scale-125`} />
            {/* Animated popup */}
        </div>
            <div
                className={`
                          absolute text-center text-neutral-500 text-xl bg-neutral-50 overflow-hidden border-2 border-neutral-200 rounded-2xl shadow-lg w-52 top-16 right-0  z-10 flex flex-col gap-y-2
                          transition-all duration-300
                          ${isOpen ? 'scale-100 opacity-100 pointer-events-auto' : 'scale-95 opacity-0 pointer-events-none'}
                          origin-top
                        `}
                style={{
                    transform: isOpen ? 'scale(1)' : 'scale(0.95)',
                    opacity: isOpen ? 1 : 0,
                }}
            >
                {
                    data.list.map((item, index) => (
                        <button key={index} onClick={()=>{handleItemClick(item)}} className={`${item == selectedItem ? "bg-[#e8f058] text-neutral-700":""} p-2 hover:bg-neutral-800 select-none hover:text-neutral-200 duration-75 ease-in cursor-pointer`}>
                            {trimText(item)}
                        </button>
                    ))
                }
            </div>
        </div>
    );
}

export default AccordionSelect;