import { MdOutlineKeyboardArrowDown } from "react-icons/md";
import all_products from '../assets/all_products.js'
import Item from '../components/Item.jsx';

const Category = ({ category, banner }) => {
  // Filter products based on category
  const filteredProducts = all_products.filter(item => item.category === category);

  return (
    <section className="container mx-auto px-8 py-12 xl:py-28">
      <div>
        {/* Banner Image */}
        <div>
          <img src={banner} alt="Category Banner" className="block my-7 mx-auto" />
        </div>

        {/* Header Row */}
        <div className="flex justify-between items-center mb-6">
          <h5>
          <span className="font-bold">  Showing {filteredProducts.length} out of  </span> {all_products.length} Products
          </h5>
          <div className="flex items-center justify-between gap-x-4 px-8 max-sm:p-4  cursor-pointer border  p-2 rounded-full ring-1 ring-slate-900/15 ">
            <span >Sort by</span>
            <MdOutlineKeyboardArrowDown />
          </div>
        </div>

        {/* Product Grid */}
        <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6'>
          {filteredProducts.map(item => (
            <Item
              key={item.id}
              id={item.id}
              image={item.image}
              name={item.name}
              new_price={item.new_price}
              old_price={item.old_price}
            />
          ))}
        </div>
        <div className="mt-16 text-center">
          <button className="bg-black text-white rounded-full px-6 py-2 hover:bg-gray-800 transition duration-300 shadow-md cursor-pointer">Load More</button>
        </div>
      </div>
    </section>
  );
};

export default Category;
