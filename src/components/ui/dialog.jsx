import * as Dialog from '@radix-ui/react-dialog'
import React from 'react'
export default function Modal({ open, onOpenChange, children, title }){
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className='fixed inset-0 bg-black/40 z-50' />
        {/* Responsive centering: flex-center on mobile/tablet, fixed-center on md+ */}
        <div className='fixed inset-0 flex items-center justify-center z-50 pointer-events-none'>
          <Dialog.Content className='
            pointer-events-auto
            w-[95vw] sm:w-full md:max-w-3xl max-h-[90vh] overflow-y-auto bg-white rounded-lg p-4 sm:p-6 shadow-lg
            relative
            md:fixed md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2
            mx-2
          '>
            {title && <Dialog.Title className='text-lg sm:text-xl font-semibold mb-2 pr-6'>{title}</Dialog.Title>}
            {children}
            <Dialog.Close asChild>
              <button className='absolute top-2 right-2 sm:top-3 sm:right-3 p-1 sm:p-2 rounded hover:bg-gray-100 text-lg'>✕</button>
            </Dialog.Close>
          </Dialog.Content>
        </div>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
