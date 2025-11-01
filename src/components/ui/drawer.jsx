import React from 'react'
export default function Drawer({ open, onClose, children, width='w-96' }){
  // Use full width on mobile, specified width on larger screens
  // For Tailwind to work, we use static classes - full width on mobile, w-96 on sm and up
  return (
    <div className={`fixed inset-0 z-50 transform ${open ? 'translate-x-0' : 'translate-x-full'} transition-transform`}>
      <div className='absolute inset-0 bg-black bg-opacity-40' onClick={onClose}></div>
      <div className={`absolute right-0 top-0 h-full w-full sm:w-96 bg-white shadow-xl p-3 sm:p-4 overflow-auto`}>{children}</div>
    </div>
  )
}
