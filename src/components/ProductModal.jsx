import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { add, remove } from '../features/wishlistSlice'
import Modal from './ui/dialog'
import Button from './ui/button'
export default function ProductModal({ product, open, onOpenChange }){
  const dispatch = useDispatch()
  const items = useSelector(s=>s.wishlist.items)
  const inWish = product && items.find(i=>i.id===product.id)
  
  const handleWishlistToggle = () => {
    if (inWish) {
      dispatch(remove(product.id))
    } else {
      dispatch(add(product))
    }
  }
  
  return (<Modal open={open} onOpenChange={onOpenChange} title={product?product.name:''}>{product && (<div className='flex flex-col md:flex-row gap-4'><img src={product.image} alt={product.name} className='w-full md:w-1/2 h-48 sm:h-64 md:h-80 object-cover rounded' /><div className='flex-1'><div className='text-gray-500 mb-2 text-sm sm:text-base'>{product.category}</div><div className='font-bold text-lg sm:text-xl mb-2'>₹{product.price}</div><p className='text-gray-700 text-sm sm:text-base'>{product.description}</p><div className='mt-4 flex flex-col sm:flex-row gap-2'><Button onClick={handleWishlistToggle} className='text-sm sm:text-base'>{inWish ? 'Remove from Wishlist' : 'Add to Wishlist'}</Button><Button variant='outline' className='text-sm sm:text-base' onClick={()=>onOpenChange(false)}>Close</Button></div></div></div>)}</Modal>)
}
