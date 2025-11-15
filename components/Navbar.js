import React from 'react'
import Link from 'next/link'
const Navbar = () => {
    return (
        <nav className='h-18 bg-purple-700 flex justify-between items-center text-white px-3'>
            <div className=' font-bold text-3xl'>
                <Link href="/"><li>BitLinks</li></Link>
            </div>
            <ul className='flex justifte-center items-center gap-10 ml-10'>
                <Link href="/"><li>Home</li></Link>
                <Link href="/about"><li>About</li></Link>
                <Link href="/shorten"><li>Shorten</li></Link>
                <Link href="/contact"><li>Contact us</li></Link>
                <li className='flex gap-3'>
                    <Link href="/shorten"><button className='bg-purple-900 p-3 text-white shadow-lg rounded-lg font-bold py-1'>Try Now</button></Link>
                    <Link href="/github"><button className='bg-purple-900 p-3 text-white shadow-lg rounded-lg font-bold py-1'>Github</button></Link>
                </li>
            </ul>
        </nav>
    )
}

export default Navbar
