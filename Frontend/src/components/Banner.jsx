import React from 'react'
import book from "../../public/Banner.jpg"

const Banner = () => {
    return (
        <>
            <div className='max-w-screen-2xl mx-auto md:px-15 px-4 flex md:flex-row flex-col'>
                <div className=' w-full order-2 md:order-1 md:w-1/2 md:mt-32 mt-12 '>
                    <div className=''>

                        <h1 className='text-4xl font-bold'>Hello, welcome here to learn something <span className='text-pink-500'>new everyday!!!</span></h1>
                        <p className='mt-10'>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Sapiente, ipsam. Doloremque sunt voluptates ullam alias. At quia consectetur officia harum, soluta minima. Unde quidem ut eaque maxime fuga beatae earum!</p>
                        <label className="flex border p-2 gap-2 items-center w-full mt-8 validator">
                            <svg className="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                                <g
                                    strokeLinejoin="round"
                                    strokeLinecap="round"
                                    strokeWidth="2.5"
                                    fill="none"
                                    stroke="currentColor"
                                >
                                    <rect width="20" height="16" x="2" y="4" rx="2"></rect>
                                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
                                </g>
                            </svg>
                            <input type="email" className='focus:outline-none' placeholder="Enter email address" required />
                        </label>
                        <div className="validator-hint hidden">Enter valid email address</div>
                    </div>
                    <button className="btn mt-6 btn-outline btn-secondary">Secondary</button>


                </div>
                <div className='w-full order-1 md:w-1/2 '>
                <div className='flex justify-center items-center md:mt-32 mt-25'>
                <img className='w-80 h-80 rounded-full   ' src={book} alt="" />
                </div>
                </div>
            </div>
        </>
    )
}

export default Banner