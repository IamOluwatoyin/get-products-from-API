import React from 'react'
import "./ProductCard.css"

const ProductCard = ({products}) => {
  return (
    <div>
      <div className='productlist-container'> 

       <div className='productlistImage-container'>
         <img src={products.image} alt='' className='product-image'/>
       </div>

       <div className='product-details'>
         <p>{products.title}</p>
         <p>${products.price}</p>
         
         <p>{products.category}</p>
         
       </div>
    </div>
    </div>
  )
}

export default ProductCard
