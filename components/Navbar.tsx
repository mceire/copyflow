'use client';

import { useState } from 'react';
import Link from 'next/link';
import { HiMenu, HiX } from 'react-icons/hi';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <nav className="fixed w-full bg-white/95 backdrop-blur-sm shadow-md z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">CF</span>
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-primary-500 to-accent-light bg-clip-text text-transparent">
              CopyFlow AI
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <Link
              href="/"
              className="text-gray-700 hover:text-primary-500 transition-colors font-medium"
            >
              Inicio
            </Link>
            <Link
              href="/about"
              className="text-gray-700 hover:text-primary-500 transition-colors font-medium"
            >
              Sobre Nosotros
            </Link>
            <Link
              href="/#beneficios"
              className="text-gray-700 hover:text-primary-500 transition-colors font-medium"
            >
              Beneficios
            </Link>
            <Link
              href="/#contacto"
              className="px-6 py-2 bg-gradient-primary text-white rounded-full font-semibold hover:shadow-lg hover:scale-105 transition-all duration-300"
            >
              Contacto
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMenu}
            className="md:hidden text-gray-700 hover:text-primary-500 transition-colors"
            aria-label="Toggle menu"
          >
            {isOpen ? <HiX size={28} /> : <HiMenu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-200">
          <div className="px-4 pt-2 pb-4 space-y-2">
            <Link
              href="/"
              className="block px-4 py-2 text-gray-700 hover:bg-primary-50 hover:text-primary-500 rounded-lg transition-colors font-medium"
              onClick={toggleMenu}
            >
              Inicio
            </Link>
            <Link
              href="/about"
              className="block px-4 py-2 text-gray-700 hover:bg-primary-50 hover:text-primary-500 rounded-lg transition-colors font-medium"
              onClick={toggleMenu}
            >
              Sobre Nosotros
            </Link>
            <Link
              href="/#beneficios"
              className="block px-4 py-2 text-gray-700 hover:bg-primary-50 hover:text-primary-500 rounded-lg transition-colors font-medium"
              onClick={toggleMenu}
            >
              Beneficios
            </Link>
            <Link
              href="/#contacto"
              className="block mx-4 mt-4 px-6 py-3 bg-gradient-primary text-white rounded-full font-semibold text-center hover:shadow-lg transition-all duration-300"
              onClick={toggleMenu}
            >
              Contacto
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
