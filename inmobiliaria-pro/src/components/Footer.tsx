'use client';

import React from 'react';
import Link from 'next/link';
import { Camera, Briefcase, Users, X, Mail, Phone, MapPin, ArrowRight } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#0A192F] text-white pt-20 pb-10 font-sans">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Logo and About */}
          <div className="space-y-6">
            <Link href="/" className="inline-block">
              <div className="text-3xl font-extrabold tracking-tighter flex items-center">
                <span className="text-red-600 mr-1">{'///'}</span>
                InmoFuture
              </div>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
              Líderes en el mercado inmobiliario premium, transformando la manera en que encuentras
              tu próximo hogar con tecnología y atención personalizada.
            </p>
            <div className="flex space-x-4">
              <Link
                href="#"
                className="bg-white/5 p-3 rounded-full hover:bg-red-600 transition-all duration-300"
              >
                <Camera size={18} />
              </Link>
              <Link
                href="#"
                className="bg-white/5 p-3 rounded-full hover:bg-red-600 transition-all duration-300"
              >
                <Briefcase size={18} />
              </Link>
              <Link
                href="#"
                className="bg-white/5 p-3 rounded-full hover:bg-red-600 transition-all duration-300"
              >
                <Users size={18} />
              </Link>
              <Link
                href="#"
                className="bg-white/5 p-3 rounded-full hover:bg-red-600 transition-all duration-300"
              >
                <X size={18} />
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-8 relative inline-block">
              Propiedades
              <span className="absolute -bottom-2 left-0 w-8 h-1 bg-red-600"></span>
            </h4>
            <ul className="space-y-4 text-sm">
              <li>
                <Link
                  href="/comprar"
                  className="text-gray-400 hover:text-white flex items-center group"
                >
                  <ArrowRight
                    size={14}
                    className="mr-2 opacity-0 group-hover:opacity-100 transition-all -ml-4 group-hover:ml-0"
                  />
                  Comprar Propiedades
                </Link>
              </li>
              <li>
                <Link
                  href="/alquilar"
                  className="text-gray-400 hover:text-white flex items-center group"
                >
                  <ArrowRight
                    size={14}
                    className="mr-2 opacity-0 group-hover:opacity-100 transition-all -ml-4 group-hover:ml-0"
                  />
                  Alquilar Propiedades
                </Link>
              </li>
              <li>
                <Link
                  href="/emprendimientos"
                  className="text-gray-400 hover:text-white flex items-center group"
                >
                  <ArrowRight
                    size={14}
                    className="mr-2 opacity-0 group-hover:opacity-100 transition-all -ml-4 group-hover:ml-0"
                  />
                  Emprendimientos
                </Link>
              </li>
              <li>
                <Link
                  href="/propiedades"
                  className="text-gray-400 hover:text-white flex items-center group"
                >
                  <ArrowRight
                    size={14}
                    className="mr-2 opacity-0 group-hover:opacity-100 transition-all -ml-4 group-hover:ml-0"
                  />
                  Buscador Avanzado
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-lg font-bold mb-8 relative inline-block">
              Compañía
              <span className="absolute -bottom-2 left-0 w-8 h-1 bg-red-600"></span>
            </h4>
            <ul className="space-y-4 text-sm">
              <li>
                <Link
                  href="/agentes"
                  className="text-gray-400 hover:text-white flex items-center group"
                >
                  <ArrowRight
                    size={14}
                    className="mr-2 opacity-0 group-hover:opacity-100 transition-all -ml-4 group-hover:ml-0"
                  />
                  Nuestros Agentes
                </Link>
              </li>
              <li>
                <Link
                  href="/contacto"
                  className="text-gray-400 hover:text-white flex items-center group"
                >
                  <ArrowRight
                    size={14}
                    className="mr-2 opacity-0 group-hover:opacity-100 transition-all -ml-4 group-hover:ml-0"
                  />
                  Contacto
                </Link>
              </li>
              <li>
                <Link href="#" className="text-gray-400 hover:text-white flex items-center group">
                  <ArrowRight
                    size={14}
                    className="mr-2 opacity-0 group-hover:opacity-100 transition-all -ml-4 group-hover:ml-0"
                  />
                  Trabaja con Nosotros
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-bold mb-8 relative inline-block">
              Contáctanos
              <span className="absolute -bottom-2 left-0 w-8 h-1 bg-red-600"></span>
            </h4>
            <ul className="space-y-6 text-sm">
              <li className="flex items-start group">
                <div className="bg-white/5 p-2 rounded-lg mr-4 group-hover:bg-red-600/20 group-hover:text-red-500 transition-colors">
                  <MapPin size={18} />
                </div>
                <span className="text-gray-400">
                  Av. Libertador 1234, Puerto Madero
                  <br />
                  CABA, Argentina
                </span>
              </li>
              <li className="flex items-center group">
                <div className="bg-white/5 p-2 rounded-lg mr-4 group-hover:bg-red-600/20 group-hover:text-red-500 transition-colors">
                  <Phone size={18} />
                </div>
                <span className="text-gray-400">+54 11 4567-8900</span>
              </li>
              <li className="flex items-center group">
                <div className="bg-white/5 p-2 rounded-lg mr-4 group-hover:bg-red-600/20 group-hover:text-red-500 transition-colors">
                  <Mail size={18} />
                </div>
                <span className="text-gray-400">info@inmofuture.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Newsletter / Bottom */}
        <div className="border-t border-white/10 pt-10 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-gray-500 text-[12px] tracking-wider uppercase">
            © 2026 INMOFUTURE REAL ESTATE. TODOS LOS DERECHOS RESERVADOS.
          </p>
          <div className="flex space-x-8 text-[11px] font-bold tracking-widest uppercase text-gray-500">
            <Link href="#" className="hover:text-white transition-colors">
              Términos
            </Link>
            <Link href="#" className="hover:text-white transition-colors">
              Privacidad
            </Link>
            <Link href="#" className="hover:text-white transition-colors">
              Cookies
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
