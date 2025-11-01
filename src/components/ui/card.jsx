import React from 'react'
export function Card({ children, className='' }){ return <div className={`bg-white rounded-lg shadow p-4 ${className}`}>{children}</div> }
export function CardTitle({ children }){ return <h3 className='font-semibold text-lg'>{children}</h3> }
export function CardContent({ children }){ return <div className='text-sm text-gray-600'>{children}</div> }
