import React from 'react'
export default function Button({ children, variant='default', className='', ...props }){
  const base = 'inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus:outline-none disabled:opacity-50'
  const variants = {
    default: 'bg-indigo-600 text-white px-4 py-2 hover:bg-indigo-700',
    ghost: 'bg-transparent px-3 py-1 hover:bg-gray-100',
    outline: 'border px-3 py-1'
  }
  return <button className={`${base} ${variants[variant]||variants.default} ${className}`} {...props}>{children}</button>
}
