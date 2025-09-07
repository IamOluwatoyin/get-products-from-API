import React, { useEffect, useState } from 'react'
import ProductCard from './ProductCard'
import "./Getproduct.css"

const Getproduct = () => {
  const[product, setProduct] = useState([])
  

  useEffect(()=>{
    const fetchProduct = async()=>{
    try{
    const res = await fetch('https://fakestoreapi.com/products',{method:"GET"})
    const data = await res.json()
    
          setProduct(data)
    console.log('products', data)
    
  }catch (err){
    console.log('this is not working', err)
  }
  }
    fetchProduct()
  },[])
  
   
  return (
    <div>
      <div className='getProduct-wrapper'>
      <h1>Product Display</h1>
      
     
       <div className='product-wrapper' >
     {product.length > 0 ? (
          product.map((item) => (
            <div key={item.id} className='product-card'>
              <ProductCard products={item} /> 
            </div>
          ))
        ) : (
          <p>Loading products...</p>
        )}
      </div>
       </div>
      
    </div>
  )
}

export default Getproduct
