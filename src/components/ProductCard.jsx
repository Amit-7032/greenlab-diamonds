import React from 'react'
import { useDispatch,useSelector } from 'react-redux'
import { add,remove } from '../features/wishlistSlice'
import { Card } from './ui/card'
import Button from './ui/button'
export default function ProductCard({ product, openProduct }){
  const dispatch = useDispatch()
  const items = useSelector(s=>s.wishlist.items)
  const inWish = items.find(i=>i.id===product.id)
  return (
    <Card className='flex flex-col h-full'>
      <button onClick={()=>openProduct(product)} className='mb-2'><img src={product.image} alt={product.name} className='h-40 sm:h-48 w-full object-cover rounded' /></button>
      <div className='flex-1'><h3 className='font-medium text-sm sm:text-base line-clamp-2'>{product.name}</h3><p className='text-xs sm:text-sm text-gray-500'>{product.category}</p></div>
      <div className='mt-3 flex items-center justify-between'><div className='font-semibold text-sm sm:text-base'>₹{product.price}</div>
        <Button variant='ghost' onClick={()=>inWish?dispatch(remove(product.id)):dispatch(add(product))} className='text-lg sm:text-xl'>{inWish? '♥' : '♡'}</Button>
      </div>
    </Card>
  )
}
