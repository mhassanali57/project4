'use client'

// rafce
import Link from 'next/link'

const Navbar = () => {
  return (
    <header className="bg-red-300 shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-black-600">Hassan</h1>
        <nav className="space-x-6">
          <Link href="/" className="hover:text-blue-500 font-medium">Home</Link>
          <Link href="/about" className="hover:text-blue-500 font-medium">About</Link>
          <Link href="/contact" className="hover:text-blue-500 font-medium">Contact</Link>
        </nav>
      </div>
    </header>
  )
}

export default Navbar
