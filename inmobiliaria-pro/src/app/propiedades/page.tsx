'use client';

import React, { useState, Suspense } from 'react';
import { PropertyCard } from '@/components/PropertyCard';
import { Property } from '@/types';
import { PropertySearch } from '@/components/search-filters/PropertySearch';
import { useRouter } from 'next/navigation';

// Mock de datos para visualización inmediata
const MOCK_PROPERTIES: Property[] = [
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
    imageUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800',
    images: [],
    description: 'Hermosa propiedad...',
    features: ['Piscina', 'Seguridad 24hs'],
    agent: {
      name: 'Valentina Della',
      photo: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200',
      phone: '+54 11 1234-5678'
    }
  },
  {
    id: '2',
    title: 'Departamento de Lujo en Puerto Madero',
    price: 780000,
    currency: 'USD',
    type: 'Apartment',
    operation: 'Sale',
    location: 'Puerto Madero, CABA',
    coordinates: { lat: -34.612, lng: -58.362 },
    beds: 3,
    baths: 2,
    sqft: 150,
    imageUrl: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=800',
    images: [],
    description: 'Vista al río...',
    features: ['Gimnasio', 'SUM'],
    agent: {
      name: 'Daniel Della',
      photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200',
      phone: '+54 11 8765-4321'
    }
  },
  {
    id: '3',
    title: 'Chalet Clásico en San Isidro',
    price: 3200,
    currency: 'USD',
    type: 'House',
    operation: 'Rent',
    location: 'San Isidro, Buenos Aires',
    coordinates: { lat: -34.471, lng: -58.528 },
    beds: 5,
    baths: 4,
    sqft: 450,
    imageUrl: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&q=80&w=800',
    images: [],
    description: 'Gran jardín...',
    features: ['Quincho', 'Garage'],
    agent: {
      name: 'Valentina Della',
      photo: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200',
      phone: '+54 11 1234-5678'
    }
  }
];

export default function PropiedadesPage() {
  const router = useRouter();

  const handleCardClick = (property: Property) => {
    router.push(`/propiedades/${property.id}`);
  };

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Header Visual */}
      <div className="bg-blue-900 text-white py-16 px-4 md:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold mb-6">
            Tu Próximo Hogar te Espera
          </h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto mb-10">
            Descubre las propiedades más exclusivas con el respaldo de Inmobiliaria Pro.
          </p>
          
          <div className="max-w-4xl mx-auto -mb-28">
            <Suspense fallback={<div className="h-24 bg-white/20 animate-pulse rounded-lg">Cargando buscador...</div>}>
              <PropertySearch />
            </Suspense>
          </div>
        </div>
      </div>

      {/* Listado de Propiedades */}
      <section className="max-w-7xl mx-auto pt-32 pb-20 px-4 md:px-8">
        <div className="flex justify-between items-center mb-10">
          <h2 className="text-3xl font-bold text-gray-800">
            Destacados del Mes
          </h2>
          <span className="text-gray-500 font-medium">
            {MOCK_PROPERTIES.length} resultados encontrados
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {MOCK_PROPERTIES.map((property) => (
            <PropertyCard 
              key={property.id} 
              property={property} 
              onClick={handleCardClick} 
            />
          ))}
        </div>
      </section>
      
      {/* Footer Pro Decorativo */}
      <div className="h-2 w-full bg-gradient-to-r from-blue-900 via-red-600 to-blue-900"></div>
    </main>
  );
}
