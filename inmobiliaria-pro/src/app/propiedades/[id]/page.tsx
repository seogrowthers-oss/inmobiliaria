'use client';

import React, { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { PropertyDetail } from '../../../components/PropertyDetail';
import { getPropertyById } from '../../../services/dataService';
import { Property } from '../../../types';

export default function PropertyPage() {
  const params = useParams();
  const router = useRouter();
  const [property, setProperty] = useState<Property | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProperty = async () => {
      if (params.id) {
        const data = await getPropertyById(params.id as string);
        setProperty(data);
      }
      setLoading(false);
    };

    fetchProperty();
  }, [params.id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-white">
        <div className="flex items-center justify-center h-[60vh]">
          <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-blue-900"></div>
        </div>
      </div>
    );
  }

  if (!property) {
    return (
      <div className="min-h-screen bg-white">
        <div className="container mx-auto px-4 py-20 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Propiedad no encontrada</h2>
          <p className="text-gray-600 mb-8">Lo sentimos, la propiedad que buscas no existe o ha sido dada de baja.</p>
          <button 
            onClick={() => router.push('/propiedades')}
            className="bg-blue-900 text-white px-8 py-3 rounded-lg font-bold hover:bg-blue-800 transition-colors"
          >
            Volver a Propiedades
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <PropertyDetail property={property} onBack={() => router.back()} />
    </div>
  );
}
