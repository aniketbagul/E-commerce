import React from 'react'
import banneroffer from '../assets/banneroffer.png'
const Offer = () => {
  return (
   <section className='bg bg-cover bg-center w-full px-4 py-24 mt-16 '   style={{ backgroundImage: `url(${banneroffer})` }}>
    <div className='container mx-auto px-4 sm:px-6 lg:px-8'>
        <h2 className='text-5xl  font-bold'>Summer Sales 50%</h2>
        <h3 className='text-2xl mt-4 text-gray-900 font-bold mb-6 capitalize'>Men's Leather formal wear Shoes </h3>
        <button className='bg-black text-white px-6 py-3 rounded-full  hover:bg-gray-800 transition cursor-pointer'>Go to store</button>
    </div>
   </section>
  )
}

export default Offer
