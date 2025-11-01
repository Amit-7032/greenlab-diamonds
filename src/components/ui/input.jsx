import React, { useRef } from 'react'
import { X } from 'lucide-react'

export default function Input({ value, onChange, ...props }) {
  const inputRef = useRef(null)
  return (
    <div className='relative'>
      <input
        ref={inputRef}
        value={value}
        onChange={onChange}
        className='border rounded px-3 py-1 w-full focus:ring-2 focus:ring-indigo-200 pr-8'
        {...props}
      />
      {value ? (
        <button
          type='button'
          onClick={() => {
            // Clear and refocus
            onChange && onChange({ target: { value: '' } })
            inputRef.current && inputRef.current.focus()
          }}
          className='absolute inset-y-0 right-1 flex items-center px-1 text-gray-400 hover:text-indigo-600 focus:outline-none text-sm'
          tabIndex={-1}
          aria-label='Clear search'
        >
          <X className='w-4 h-4' />
        </button>
      ) : null}
    </div>
  )
}
