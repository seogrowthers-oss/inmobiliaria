'use client';

import React, { useState } from 'react';
import { Hero } from '@/components/Hero';
import { PropertyCard } from '@/components/PropertyCard';
import { Property } from '@/types';
import { ArrowRight, MessageCircle } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { RentCarousel } from '@/components/RentCarousel';

// Mock de datos para la Home
const FEATURED_PROPERTIES: Property[] = [
  {
    id: '1',
    title: 'Casa Moderna con Piscina en Nordelta',
    price: 450000,
    currency: 'USD',
    type: 'House',
    operation: 'Sale',
    location: 'Nordelta, Tigre',
    coordinates: { lat: -34.405, lng: -58.645 },
    beds: 4,
    baths: 3,
    sqft: 280,
    imageUrl:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800',
    images: [],
    description: 'Hermosa propiedad...',
    features: ['Piscina', 'Seguridad 24hs'],
    agent: {
      name: 'Valentina Della',
      photo:
        'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200',
      phone: '+54 11 1234-5678',
    },
  },
  {
    id: '2',
    title: 'Departamento Minimalista en Palermo',
    price: 235000,
    currency: 'USD',
    type: 'Apartment',
    operation: 'Sale',
    location: 'Palermo Hollywood, CABA',
    coordinates: { lat: -34.582, lng: -58.433 },
    beds: 2,
    baths: 1,
    sqft: 65,
    imageUrl:
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=800',
    images: [],
    description: 'Excelente monoambiente...',
    features: ['Gimnasio', 'Luz Natural'],
    agent: {
      name: 'Daniel Della',
      photo:
        'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200',
      phone: '+54 11 8765-4321',
    },
  },
  {
    id: '3',
    title: 'Oficina Boutique en Recoleta',
    price: 1200,
    currency: 'USD',
    type: 'Apartment',
    operation: 'Rent',
    location: 'Recoleta, CABA',
    coordinates: { lat: -34.588, lng: -58.397 },
    beds: 0,
    baths: 1,
    sqft: 45,
    imageUrl:
      'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800',
    images: [],
    description: 'Ubicación estratégica...',
    features: ['Internet Fibra', 'Seguridad'],
    agent: {
      name: 'Valentina Della',
      photo:
        'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200',
      phone: '+54 11 1234-5678',
    },
  },
];

export default function Home() {
  const router = useRouter();

  const handleSearch = (filters: Record<string, unknown>) => {
    console.log('Buscando con filtros:', filters);
    // Redirección lógica aquí
  };

  const handleCardClick = (property: Property) => {
    router.push(`/propiedades/${property.id}`);
  };

  return (
    <main className="flex flex-col w-full">
      {/* Hero Section */}
      <Hero onSearch={handleSearch} />

      {/* Rent Houses Carousel Section */}
      <RentCarousel />

      {/* Featured Properties Section */}
      <section className="bg-white py-20 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-4">Propiedades Destacadas</h2>
              <p className="text-gray-600 text-lg">
                Las mejores oportunidades del mercado seleccionadas para vos.
              </p>
            </div>
            <div className="flex items-center gap-6 text-blue-900 font-semibold">
              <Link
                href="/propiedades?operation=Rent"
                className="flex items-center hover:underline group"
              >
                Ver Alquileres{' '}
                <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="/propiedades?operation=Sale"
                className="flex items-center hover:underline group"
              >
                Ver Ventas{' '}
                <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {FEATURED_PROPERTIES.map((property) => (
              <PropertyCard key={property.id} property={property} onClick={handleCardClick} />
            ))}
          </div>
        </div>
      </section>

      {/* Floating Chat Widget Mockup */}
      <div className="fixed bottom-8 right-8 z-50">
        <button className="bg-blue-900 hover:bg-blue-800 text-white p-4 rounded-full shadow-2xl transition-all hover:scale-110 active:scale-95 group">
          <MessageCircle className="w-8 h-8" />
          <span className="absolute right-full mr-4 top-1/2 -translate-y-1/2 bg-white text-gray-800 px-4 py-2 rounded-lg shadow-xl text-sm font-bold opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity whitespace-nowrap border border-gray-100">
            ¿En qué puedo ayudarte?
          </span>
        </button>
      </div>

      {/* Trust Section / Footer Decorativo */}
      <div className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 opacity-50 grayscale hover:grayscale-0 transition-all">
            {/* Logos de partners o inmobiliarias */}
            <div className="flex items-center justify-center font-bold text-2xl text-gray-400">
              PARTNER A
            </div>
            <div className="flex items-center justify-center font-bold text-2xl text-gray-400">
              PARTNER B
            </div>
            <div className="flex items-center justify-center font-bold text-2xl text-gray-400">
              PARTNER C
            </div>
            <div className="flex items-center justify-center font-bold text-2xl text-gray-400">
              PARTNER D
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
