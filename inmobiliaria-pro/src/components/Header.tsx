'use client';

import React, { useState } from 'react';
import { Menu, X, User, Heart } from 'lucide-react';
import Link from 'next/link';

export const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md shadow-sm font-sans border-b border-gray-100">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center group">
            <div className="text-2xl md:text-3xl font-extrabold tracking-tighter text-blue-900 flex items-center">
              <span className="text-red-600 mr-1 transition-transform group-hover:rotate-12 group-hover:scale-110">
                {'///'}
              </span>
              InmoFuture
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex space-x-8 items-center text-gray-600 font-bold text-[11px] lg:text-[13px] tracking-wider uppercase">
            <Link
              href="/comprar"
              className="hover:text-red-600 transition-colors border-b-2 border-transparent hover:border-red-600 py-1"
            >
              COMPRAR
            </Link>
            <Link
              href="/alquilar"
              className="hover:text-red-600 transition-colors border-b-2 border-transparent hover:border-red-600 py-1"
            >
              ALQUILAR
            </Link>
            <Link
              href="/emprendimientos"
              className="hover:text-red-600 transition-colors border-b-2 border-transparent hover:border-red-600 py-1"
            >
              EMPRENDIMIENTOS
            </Link>
            <Link
              href="/agentes"
              className="hover:text-red-600 transition-colors border-b-2 border-transparent hover:border-red-600 py-1"
            >
              AGENTES
            </Link>
            <Link
              href="/contacto"
              className="hover:text-red-600 transition-colors border-b-2 border-transparent hover:border-red-600 py-1"
            >
              CONTACTO
            </Link>
          </nav>

          {/* Right Icons */}
          <div className="hidden md:flex items-center space-x-8">
            <Link
              href="/perfil"
              className="flex items-center text-gray-700 hover:text-red-600 transition-all hover:scale-105 group"
            >
              <Heart className="w-5 h-5 mr-2 group-hover:fill-red-600" />
              <span className="text-sm font-semibold">Favoritos</span>
            </Link>
            <Link
              href="/login"
              className="flex items-center text-gray-700 hover:text-blue-900 transition-all hover:scale-105 border-2 border-gray-100 px-4 py-2 rounded-full hover:border-blue-900/10 hover:bg-gray-50"
            >
              <User className="w-5 h-5 mr-2" />
              <span className="text-sm font-bold">Ingresar</span>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-900 focus:outline-none p-2 hover:bg-gray-50 rounded-lg"
            >
              {isMenuOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 py-6 px-6 shadow-2xl absolute w-full animate-in fade-in slide-in-from-top-4 duration-300">
          <nav className="flex flex-col space-y-6 text-gray-800 font-bold uppercase tracking-widest text-sm">
            <Link
              href="/comprar"
              onClick={() => setIsMenuOpen(false)}
              className="hover:text-red-600"
            >
              Comprar
            </Link>
            <Link
              href="/alquilar"
              onClick={() => setIsMenuOpen(false)}
              className="hover:text-red-600"
            >
              Alquilar
            </Link>
            <Link
              href="/emprendimientos"
              onClick={() => setIsMenuOpen(false)}
              className="hover:text-red-600"
            >
              Emprendimientos
            </Link>
            <Link
              href="/agentes"
              onClick={() => setIsMenuOpen(false)}
              className="hover:text-red-600"
            >
              Agentes
            </Link>
            <Link
              href="/contacto"
              onClick={() => setIsMenuOpen(false)}
              className="hover:text-red-600"
            >
              Contacto
            </Link>
            <hr className="border-gray-100" />
            <div className="flex justify-around pt-2">
              <Link
                href="/perfil"
                onClick={() => setIsMenuOpen(false)}
                className="flex flex-col items-center gap-2 text-gray-600"
              >
                <Heart className="w-6 h-6" /> <span className="text-[10px]">Favoritos</span>
              </Link>
              <Link
                href="/login"
                onClick={() => setIsMenuOpen(false)}
                className="flex flex-col items-center gap-2 text-gray-600"
              >
                <User className="w-6 h-6" /> <span className="text-[10px]">Ingresar</span>
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
