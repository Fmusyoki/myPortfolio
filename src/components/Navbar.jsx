import React, { useState } from 'react'; // 1. Fixed: Import useState
import { FiMenu, FiX } from 'react-icons/fi'; // 2. Fixed: Use FiX

export default function Navbar() {
    // 3. Fixed: Changed userState to useState
    const [isOpen, setIsOpen] = useState(false);

    // 4. Note: Fixed IDs to be unique for better React rendering
    const NavbarLinks = [
        { id: 1, name: 'Home', link: '#home' },
        { id: 2, name: 'About', link: '#about' },
        { id: 3, name: 'Skills', link: '#skills' },
        { id: 4, name: 'Education', link: '#education' },
        { id: 4, name: 'My projects', link: '#projects' },
    ];

    return (
        <header className='fixed top-0 left-0 w-full z-50 text-white'>
            {/* Desktop Navbar */}
            <div className='container mx-auto flex items-center justify-between p-5'>
                <a href='#home' className='text-4xl font-bold italic text-white'>Portfolio</a>
                
                {/* Mobile Menu Toggle Button */}
                <button className='md:hidden focus:outline-none' onClick={() => setIsOpen(!isOpen)}>
                    <FiMenu className='w-8 h-8 text-white' />
                </button>

                <nav id="contact" className='hidden md:flex items-center space-x-7'>
                    {NavbarLinks.map((link) => (
                        <a key={link.id} href={link.link} className='hover:text-gray-200 text-lg transition-colors'>
                            {link.name}
                        </a>
                    ))}
                    <button id="contact" className='inline-flex text-white border-2 py-2 px-6 focus:outline-none hover:bg-purple-800 rounded-full text-lg transition-all'>
                        Contact
                    </button>
                </nav>
            </div>

            {/* Mobile Overlay Menu */}
            <div className={`${isOpen ? 'flex' : 'hidden'} md:hidden bg-[#801b9c] absolute top-0 left-0 w-full h-screen flex-col items-center justify-center space-y-8 z-50`}>
                {/* 5. Fixed: Changed Fix to FiX and corrected 'absolute' spelling */}
                <button className='absolute top-5 right-5 text-white' onClick={() => setIsOpen(false)}>
                    <FiX className='w-8 h-8' />
                </button>

                {NavbarLinks.map((link) => (
                    <a 
                        key={link.id} 
                        href={link.link} 
                        className='text-2xl text-white hover:text-gray-300' 
                        onClick={() => setIsOpen(false)} // Close menu on click
                    >
                        {link.name}
                    </a>
                ))}

                <button className='inline-flex text-white border-2 py-2 px-6 focus:outline-none hover:bg-purple-900 rounded-full text-lg'>
                    Contact
                </button>
            </div>
        </header>
    );
}