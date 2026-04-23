'use client';

import React, { useRef, useEffect, useState } from 'react';
import Image from 'next/image';
import { MOCK_PROPERTIES } from '@/services/mockData';
import { ChevronLeft, ChevronRight, MapPin, Maximize } from 'lucide-react';
import Link from 'next/link';

export const RentCarousel: React.FC = () => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  // Filtramos solo casas (House) en alquiler (Rent)
  const rentHouses = MOCK_PROPERTIES.filter((p) => p.operation === 'Rent' && p.type === 'House');

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth, scrollWidth } = scrollRef.current;
      let scrollTo = direction === 'left' ? scrollLeft - clientWidth : scrollLeft + clientWidth;

      // Loop logic
      if (scrollTo < 0) {
        scrollTo = scrollWidth - clientWidth;
      } else if (scrollTo >= scrollWidth - 50) {
        // Un margen pequeño para evitar errores de precisión
        scrollTo = 0;
      }

      scrollRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  // Autoplay Effect
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isAutoPlaying) {
      interval = setInterval(() => {
        scroll('right');
      }, 5000); // Cambia cada 5 segundos
    }
    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  // Pause autoplay on hover/touch
  const handleInteraction = () => {
    setIsAutoPlaying(false);
    // Reiniciar autoplay después de 10 segundos de inactividad
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  if (rentHouses.length === 0) return null;

  return (
    <section className="py-24 bg-[#0A192F] overflow-hidden relative">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-900/20 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[30%] h-[30%] bg-red-900/10 blur-[100px] rounded-full"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-8">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-12 h-[2px] bg-red-600"></span>
              <span className="text-red-500 font-black uppercase tracking-[0.3em] text-[10px]">
                Selección Premium
              </span>
            </div>
            <h2 className="text-5xl md:text-6xl font-black text-white tracking-tighter leading-none mb-6">
              Casas en{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-red-800">
                Alquiler
              </span>
            </h2>
            <p className="text-blue-100/60 text-lg md:text-xl font-medium leading-relaxed">
              Descubrí residencias exclusivas con todas las comodidades que buscás en las mejores
              zonas de Neuquén.
            </p>
          </div>
          <div className="flex gap-4">
            <button
              onClick={() => scroll('left')}
              className="group p-5 rounded-2xl border border-white/10 text-white hover:bg-white hover:text-black transition-all duration-500 shadow-xl backdrop-blur-sm"
              aria-label="Anterior"
            >
              <ChevronLeft size={28} className="group-hover:-translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() => scroll('right')}
              className="group p-5 rounded-2xl border border-white/10 text-white hover:bg-white hover:text-black transition-all duration-500 shadow-xl backdrop-blur-sm"
              aria-label="Siguiente"
            >
              <ChevronRight size={28} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>

        <div
          ref={scrollRef}
          onMouseEnter={() => setIsAutoPlaying(false)}
          onMouseLeave={() => setIsAutoPlaying(true)}
          onTouchStart={handleInteraction}
          className="flex gap-10 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-12 pt-4 px-2"
        >
          {rentHouses.map((prop) => (
            <div
              key={prop.id}
              className="min-w-[320px] md:min-w-[500px] aspect-[4/5.5] relative rounded-[3rem] overflow-hidden group snap-center shadow-[0_35px_60px_-15px_rgba(0,0,0,0.6)] border border-white/5"
            >
              <Image
                src={prop.imageUrl}
                alt={prop.title}
                fill
                className="object-cover transition-transform duration-1000 group-hover:scale-110 ease-out"
                sizes="(max-width: 768px) 100vw, 500px"
              />
              {/* Overlay Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A192F] via-[#0A192F]/20 to-transparent opacity-90 group-hover:opacity-100 transition-opacity"></div>

              {/* Top Badge */}
              <div className="absolute top-8 left-8 transform -translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                <span className="bg-white/10 backdrop-blur-xl text-white text-[10px] font-black uppercase tracking-[0.2em] px-6 py-3 rounded-2xl border border-white/20 shadow-2xl">
                  Disponibilidad Inmediata
                </span>
              </div>

              {/* Bottom Content */}
              <div className="absolute bottom-0 left-0 right-0 p-10 text-white transform transition-transform duration-500 group-hover:-translate-y-2">
                <div className="flex items-center gap-2 text-red-500 mb-4 font-black uppercase tracking-widest text-[10px]">
                  <MapPin size={14} strokeWidth={3} />
                  <span>{prop.location}</span>
                </div>

                <h3 className="text-3xl md:text-4xl font-black mb-6 leading-[1.1] tracking-tighter group-hover:text-red-500 transition-colors">
                  {prop.title}
                </h3>

                <div className="flex justify-between items-center pt-6 border-t border-white/10">
                  <div>
                    <p className="text-[10px] text-blue-200/50 font-black uppercase tracking-[0.2em] mb-2">
                      Inversión Mensual
                    </p>
                    <div className="flex items-baseline gap-1">
                      <span className="text-xl font-bold text-red-500">{prop.currency}</span>
                      <p className="text-4xl font-black tracking-tight">
                        {prop.price.toLocaleString()}
                      </p>
                    </div>
                  </div>

                  <Link
                    href={`/propiedades/${prop.id}`}
                    className="flex items-center justify-center w-16 h-16 bg-white text-black rounded-3xl hover:bg-red-600 hover:text-white transition-all duration-500 hover:scale-110 shadow-2xl group/btn"
                  >
                    <Maximize
                      size={24}
                      className="group-hover/btn:rotate-12 transition-transform"
                    />
                  </Link>
                </div>
              </div>
            </div>
          ))}

          {/* View All Card */}
          <Link
            href="/alquilar"
            className="min-w-[320px] md:min-w-[500px] aspect-[4/5.5] relative rounded-[3rem] overflow-hidden group snap-center border-2 border-dashed border-white/10 hover:border-red-600/50 transition-all flex flex-col items-center justify-center text-center p-12 bg-white/5 backdrop-blur-sm"
          >
            <div className="w-24 h-24 bg-white/5 rounded-full flex items-center justify-center mb-8 group-hover:bg-red-600 transition-all duration-500">
              <ChevronRight
                size={48}
                className="text-white group-hover:translate-x-2 transition-transform"
              />
            </div>
            <h3 className="text-3xl font-black text-white mb-4 tracking-tighter">
              Explorar Todos los Alquileres
            </h3>
            <p className="text-blue-100/40 font-bold uppercase tracking-widest text-xs">
              Más de 50 propiedades disponibles
            </p>
          </Link>
        </div>
      </div>
    </section>
  );
};
