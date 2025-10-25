import React from 'react'

const NewLetter = () => {
    return (
        <section className='container mx-auto px-4 sm:px-6 lg:px-8 py-12  xl:py-28 bg-white'>
            <div className='max-w-2xl mx-auto text-center flex flex-col gap-6'>
                <h3 className='text-4xl font-bold '>Get Exclusive offer on Your Email</h3>
                <h4 className='uppercase bold-18'> Subscrive to our newsletter and stay updated</h4>
                 <div className='flex items-center justify-between rounded-full ring-1 ring-slate-800/50 hover:ring-slate-900/100 bg-w-full  max-w[588px'>
                    <input type="email" placeholder='Your email address' className='w-full bg-transparent ml-7 border-none outline-0 ' />
                    <button className='bg-gray-900 text-white px-6 py-3 rounded-full hover:bg-gray-800 transition cursor-pointer '>Subscribe</button>
                </div>
            </div>
        </section>
    )
}

export default NewLetter