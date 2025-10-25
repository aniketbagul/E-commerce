import React from 'react'
import { FaSearch } from 'react-icons/fa'
import { Link } from 'react-router-dom'

const Item = ({id,name,image,old_price,new_price}) => {
  return (
    <div className=' rounded-xl shadow-lg overflow-hidden '>
        <div className='relative flex justify-center items-center group overflow-hidden transition-all duration-100'>
        <Link to={`product/${id}`} className='h-12 bg-white rounded-full flex items-center justify-center absolute top-1/2 bottom-1/2  !py-2 z-20 scale-0 group-hover:scale-100 transition-all duration-700'><FaSearch className='
        hover:rotate-90 hover:scale-125 transition-all duration-200' /></Link>
        <img src={image} alt="productImage" className='w-full block object-cover group-hover:scale-110 transition-all duration-1000' />
    </div>
    <div>
        <h4 className='text-base font-medium line-clamp-2 text-gray-30'>{name}.00</h4>
        <div className='flex gap-5'>
            <div className='text-base font-bold '>{old_price}.00</div>
            <div className='text-orange-400 text-base font-bold line-through'>{new_price }.00</div>
        </div>
    </div>
    </div>
  )
}

export default Item