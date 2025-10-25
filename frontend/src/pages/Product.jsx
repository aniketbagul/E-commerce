import React, { useContext } from 'react'
import all_products from '../assets/all_products'
import { ShopContext } from '../Context/ShopContext.jsx';
import{ useParams } from 'react-router-dom';
import ProductHd from '../components/ProductHd.jsx';
const Product = () => {
  const {all_products} = useContext(ShopContext);
  const {productId } = useParams();
  const product = all_products.find((e) => e.id === Number(productId));
  return (
    <section>
      <ProductHd />
    </section>
  )
}

export default Product