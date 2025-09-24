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

    // Helper to trim text to 12 characters
    const trimText = (text) => {
        if (typeof text !== 'string') return text;
        return text.length > 12 ? text.slice(0, 12) + "..." : text;
    };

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

    return (
        <div className='relative' ref={dropdownRef}>
            <div onClick={toggleIsOpen} className=' rounded-full relative w-30 flex hover:text-neutral-600 duration-100 gap-x-2 justify-center group items-center cursor-pointer' >
                <p className={` font-lato text-xl ${isOpen ? "text-neutral-700 font-bold" : ""}`}>{trimText(selectedItem)}</p>
                <div className={`select-none text-neutral-600 transition-colors ${isOpen ? " " : ""}  flex items-center justify-center`}>
                    <PiCaretDownBold className={`${isOpen ? "rotate-180" : ""} transition-all duration-300 `} />
                    {/* Animated popup */}
                </div>
            </div>
            <ul
                className={`
                        absolute text-center text-neutral-500 text-xl bg-neutral-100 pb-4 overflow-hidden  shadow-lg w-52 top-12 -right-10 flex flex-col gap-y-2
                        transition-all duration-300 z-50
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
                        <li key={index} onClick={toggleIsOpen} className={`${item == selectedItem ? "bg-[#e8f058] text-neutral-700" : ""} p-2 hover:bg-neutral-800 select-none hover:text-neutral-200 duration-75 ease-in cursor-pointer`}>
                            {trimText(item)}
                        </li>
                    ))
                }
            </ul>
        </div>
    );
}

export default AccordionSelect;