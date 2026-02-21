'use client'

import Link from "next/link";
import { useState } from "react";

export default function AboutLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const [count, setCount] = useState(0);
  
  return (
    <div>
      <h1>About Header</h1>
      <h1>Current In Layout</h1>
      <div>Layout Count: {count}</div>
      <button className="px-4 py-2 border-2 border-gray-300 rounded-md cursor-pointer" onClick={() => setCount(count + 1)}>Increment</button>
      <button className="px-4 py-2 border-2 border-gray-300 rounded-md cursor-pointer" onClick={() => setCount(count - 1)}>Decrement</button>
      <hr />
      <div>{children}</div>
      <hr />
      <h1>About Footer</h1>

      <Link className="px-4 py-2 border-2 border-gray-300 rounded-md cursor-pointer" href="/about/me">Me</Link>
      <Link className="px-4 py-2 border-2 border-gray-300 rounded-md cursor-pointer" href="/about/profile">Profile</Link>
    </div>
  )
}
