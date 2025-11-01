import React from 'react'
import ProductCard from './ProductCard'
import Skeleton from './ui/skeleton'
export default function ProductList({ products, loading, openProduct }){
  if(loading) return (<div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4'>{Array.from({length:8}).map((_,i)=>(<div key={i} className='p-3'><Skeleton className='h-64 w-full' /></div>))}</div>)
  if(products.length===0) return <div className='text-gray-500'>No products found.</div>
  return (<div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4'>{products.map(p=><ProductCard key={p.id} product={p} openProduct={openProduct} />)}</div>)
}
