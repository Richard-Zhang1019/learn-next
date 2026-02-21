'use client'
import React, { useState } from 'react'

export default function Template({ children }: { children: React.ReactNode }) {
  const [count, setCount] = useState(0);
  return (
    <div>
      <h1>Current In Template</h1>
      <div>Template Count: {count}</div>
      <button className="px-4 py-2 border-2 border-gray-300 rounded-md cursor-pointer" onClick={() => setCount(count + 1)}>Increment</button>
      <button className="px-4 py-2 border-2 border-gray-300 rounded-md cursor-pointer" onClick={() => setCount(count - 1)}>Decrement</button>
      <div>{children}</div>
    </div>
  )
}