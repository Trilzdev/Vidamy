import { BiSolidStar, BiSolidStarHalf } from "react-icons/bi";

function TestimonyCard({name,testimony,rating, image}) {

    // Helper to render stars based on rating (e.g. 4.5)
    const renderStars = (rating) => {
        const stars = [];
        const fullStars = Math.floor(rating);
        const hasHalfStar = rating % 1 >= 0.5;
        for (let i = 0; i < fullStars; i++) {
            stars.push(<BiSolidStar key={i} />);
        }
        if (hasHalfStar) {
            stars.push(<BiSolidStarHalf key="half" />);
        }
        // Optionally fill up to 5 stars with empty placeholders if needed
        return stars;
    };

    return (
        <div className="w-[430px] overflow-hidden relative bg-black rounded-3xl h-[570px] group">
            <img src={image} alt="" className='absolute -top-0 group-hover:scale-125 duration-[2000ms]' />
            <div className='absolute bottom-0 from-transparent to-neutral-900 bg-gradient-to-b h-full w-full flex flex-col justify-end gap-y-4 px-6 py-6'>
                <div className=''>
                    <div className='flex gap-1 text-xl mb-2 text-yellow-400'>
                        {renderStars(rating)}
                    </div>
                    <p className='text-neutral-300 text-lg border-b pb-4 border-neutral-500 font-inter  '>
                        {testimony}
                    </p>
                </div>
                <div className='flex items-center'>
                    <div className=' h-12 w-12 overflow-hidden rounded-full mr-4 shadow-lg'>
                        <img src={image} alt="" />
                    </div>
                    <p className='text-neutral-100 text-xl '>{name}</p>
                </div>
            </div>
            <div className='absolute bg-neutral-200 bottom-0 top-0 right-0 h-full w-full flex flex-col justify-end gap-y-4 px-6 py-6 group-hover:opacity-100 opacity-0 transition-all duration-300'>
                <div className=' absolute top-0 right-0 px-6 py-6'>
                    <div className='flex gap-1 text-xl mb-2 text-yellow-400 relative top-0'>
                        {renderStars(rating)}
                    </div>
                    <p className='text-neutral-600 text-lg pb-4 font-inter'>
                        {testimony}
                    </p>
                </div>
                <div className='flex items-center'>
                    <div className=' h-12 w-12 overflow-hidden rounded-full mr-4 shadow-lg'>
                        <img src={image} alt="" />
                    </div>
                    <p className='text-neutral-700 text-xl '>{name}</p>
                </div>
            </div>
        </div>
    )
}

export default TestimonyCard;