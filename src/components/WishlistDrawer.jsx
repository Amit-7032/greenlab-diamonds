import React from 'react'
import Drawer from './ui/drawer'
import { useSelector,useDispatch } from 'react-redux'
import { remove,clear } from '../features/wishlistSlice'
import Button from './ui/button'
export default function WishlistDrawer({ open, onClose }){
  const items = useSelector(s=>s.wishlist.items)
  const dispatch = useDispatch()
  return (
    <Drawer open={open} onClose={onClose} width='w-96'>
      <div className='flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-2'>
        <h2 className='text-base sm:text-lg font-semibold'>Wishlist ({items.length})</h2>
        <div className='flex gap-2'>
          <Button variant='ghost' onClick={()=>dispatch(clear())} className='text-red-500 text-xs sm:text-sm'>Clear</Button>
          <Button variant='ghost' onClick={onClose} className='text-xs sm:text-sm'>Close</Button>
        </div>
      </div>
      {items.length===0? <div className='text-gray-500 text-sm sm:text-base'>No items in wishlist.</div> : (<ul className='space-y-3'>{items.map(i=>(<li key={i.id} className='flex items-center gap-2 sm:gap-3'><img src={i.image} className='w-12 h-12 sm:w-16 sm:h-16 object-cover rounded flex-shrink-0' /><div className='flex-1 min-w-0'><div className='font-medium text-sm sm:text-base truncate'>{i.name}</div><div className='text-xs sm:text-sm text-gray-500'>₹{i.price}</div></div><Button variant='ghost' onClick={()=>dispatch(remove(i.id))} className='text-red-500 text-xs sm:text-sm flex-shrink-0'>Remove</Button></li>))}</ul>)}
    </Drawer>
  )
}
