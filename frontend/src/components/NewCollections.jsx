import React from 'react'
import LATEST from '../assets/latest.js'
import Item from './Item.jsx'
const NewCollections = () => {
  return (
    <section className='bg-white'>
        <div className='max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 py-12 '>
            <h3 className='text-2xl font-bold mb-6 text-center'>
                Latest Products 
            </h3><hr className='h-[3px] md:w-1/2 mx-auto bg-gradient-to-1 from-transparent via-black to-transparent mb-16'/>
            <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6'>
                {LATEST.map((item) =>(
                    <Item key={item.id} id={item.id} image={item.image} name={item.name} new_price={item.new_price} old_price={item.old_price} />
                ))}
            </div>
        </div>
    </section>
  )
}

export default NewCollections