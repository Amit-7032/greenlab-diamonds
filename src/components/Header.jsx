import React from 'react'
import Input from './ui/input'
import Button from './ui/button'
import { Heart } from 'lucide-react'
import { useSelector } from 'react-redux'

const formatCategoryLabel = (category) => {
  if (!category) return ''
  // Handle special cases
  if (category === 'nosepin') return 'Nose Pin'
  // Capitalize first letter and make rest lowercase for consistency
  return category.charAt(0).toUpperCase() + category.slice(1).toLowerCase()
}

export default function Header({ onSearch, openWishlist, onCategorySelect, categories = [], search }){
  const wishlistCount = useSelector((s) => s.wishlist.items.length)
  return (
    <header className='bg-white shadow'>
      <div className='max-w-6xl mx-auto px-3 sm:px-4 lg:px-6 py-3 sm:py-4'>
        {/* Desktop/Tablet Layout: Single row with everything */}
        <div className='hidden md:flex items-center gap-3 lg:gap-4'>
          <div className='text-base lg:text-lg font-bold flex-shrink-0 whitespace-nowrap'>Greenlab Diamonds</div>
          
          {/* Categories on larger screens */}
          <nav className='flex gap-1.5 lg:gap-2 flex-wrap flex-1 min-w-0'>
            {categories.map(cat => (
              <button 
                key={cat} 
                onClick={() => onCategorySelect && onCategorySelect(cat)}
                className='px-2 py-1 rounded hover:bg-gray-100 text-xs lg:text-sm whitespace-nowrap'
              >
                {formatCategoryLabel(cat)}
              </button>
            ))}
          </nav>
          
          {/* Search - smaller on desktop */}
          <div className='w-44 lg:w-52 flex-shrink-0'>
            <Input value={search} onChange={e=>onSearch(e.target.value)} placeholder='Search...' />
          </div>
          
          <Button variant='ghost' onClick={openWishlist} className="relative flex-shrink-0 p-2">
            <Heart className='w-5 h-5' />
            {wishlistCount > 0 && (
              <span
                className="
                  absolute 
                  top-1.5 right-2.5
                  translate-x-1/2 -translate-y-1/2
                  bg-red-500 text-white text-[10px] font-semibold
                  w-3.5 h-3.5 rounded-full flex items-center justify-center
                  shadow-sm ring-1 ring-white
                "
              >
                {wishlistCount}
              </span>
            )}
          </Button>
        </div>

        {/* Mobile Layout: Stacked */}
        <div className='md:hidden'>
          {/* Top Row: Logo, Wishlist */}
          <div className='flex items-center justify-between gap-2 mb-2'>
            <div className='text-xl font-bold flex-shrink-0'>Greenlab Diamonds</div>
            <Button variant='ghost' onClick={openWishlist} className="relative flex-shrink-0 p-2">
              <Heart className='w-5 h-5' />
              {wishlistCount > 0 && (
              <span
                className="
                  absolute 
                  top-1.5 right-2.5
                  translate-x-1/2 -translate-y-1/2
                  bg-red-500 text-white text-[10px] font-semibold
                  w-3.5 h-3.5 rounded-full flex items-center justify-center
                  shadow-sm ring-1 ring-white
                "
              >
                {wishlistCount}
              </span>
            )}
            </Button>
          </div>
          {/* Search Bar Row */}
          <div className='mb-3'>
            <Input value={search} onChange={e=>onSearch(e.target.value)} placeholder='Search products...' />
          </div>
          {/* Categories Navigation */}
          <nav className='flex gap-2 flex-wrap'>
            {categories.map(cat => (
              <button 
                key={cat} 
                onClick={() => onCategorySelect && onCategorySelect(cat)}
                className='px-2 py-1 rounded hover:bg-gray-100 text-xs'
              >
                {formatCategoryLabel(cat)}
              </button>
            ))}
          </nav>
        </div>
      </div>
    </header>
  )
}
