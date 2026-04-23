'use client';

import React, { useCallback, useState } from 'react';
import { GoogleMap, useJsApiLoader, Marker } from '@react-google-maps/api';

interface PropertyMapProps {
  location: string;
  coordinates: {
    lat: number;
    lng: number;
  };
}

const containerStyle = {
  width: '100%',
  height: '400px',
  borderRadius: '12px',
};

export const PropertyMap: React.FC<PropertyMapProps> = ({ location, coordinates }) => {
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || '';

  const { isLoaded } = useJsApiLoader({
    id: 'google-map-script',
    googleMapsApiKey: apiKey,
  });

  const onLoad = useCallback(function callback(_map: google.maps.Map) {
    // Map is loaded
  }, []);

  const onUnmount = useCallback(function callback(_map: google.maps.Map) {
    // Map is unmounted
  }, []);

  if (!apiKey) {
    return (
      <div className="w-full h-[400px] rounded-xl bg-gray-100 flex flex-col items-center justify-center p-8 text-center border-2 border-dashed border-gray-300">
        <div className="bg-white p-4 rounded-full shadow-sm mb-4">
          <svg
            className="w-10 h-10 text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
            />
          </svg>
        </div>
        <h3 className="text-gray-900 font-bold mb-2 text-lg">Google Maps no configurado</h3>
        <p className="text-gray-500 text-sm max-w-md">
          Para ver el mapa interactivo, por favor añade tu clave de API de Google Maps en el archivo{' '}
          <code className="bg-gray-200 px-1 rounded">.env.local</code> como{' '}
          <code className="bg-gray-200 px-1 rounded">NEXT_PUBLIC_GOOGLE_MAPS_API_KEY</code>.
        </p>
        <div className="mt-4 bg-blue-50 p-3 rounded-lg border border-blue-100 text-xs text-blue-800 font-medium">
          Mostrando ubicación: {location} ({coordinates.lat.toFixed(4)},{' '}
          {coordinates.lng.toFixed(4)})
        </div>
      </div>
    );
  }

  if (!isLoaded) {
    return (
      <div className="w-full h-[400px] rounded-xl bg-gray-50 animate-pulse flex items-center justify-center">
        <span className="text-gray-400 font-medium">Cargando mapa...</span>
      </div>
    );
  }

  return (
    <div className="rounded-xl overflow-hidden shadow-sm border border-gray-200">
      <GoogleMap
        mapContainerStyle={containerStyle}
        center={coordinates}
        zoom={15}
        onLoad={onLoad}
        onUnmount={onUnmount}
        options={{
          disableDefaultUI: false,
          clickableIcons: true,
          scrollwheel: false,
          styles: [
            {
              featureType: 'administrative',
              elementType: 'labels.text.fill',
              stylers: [{ color: '#444444' }],
            },
            {
              featureType: 'landscape',
              elementType: 'all',
              stylers: [{ color: '#f2f2f2' }],
            },
            {
              featureType: 'poi',
              elementType: 'all',
              stylers: [{ visibility: 'off' }],
            },
            {
              featureType: 'road',
              elementType: 'all',
              stylers: [{ saturation: -100 }, { lightness: 45 }],
            },
            {
              featureType: 'road.highway',
              elementType: 'all',
              stylers: [{ visibility: 'simplified' }],
            },
            {
              featureType: 'road.arterial',
              elementType: 'labels.icon',
              stylers: [{ visibility: 'off' }],
            },
            {
              featureType: 'transit',
              elementType: 'all',
              stylers: [{ visibility: 'off' }],
            },
            {
              featureType: 'water',
              elementType: 'all',
              stylers: [{ color: '#1e3a8a' }, { visibility: 'on' }],
            },
          ],
        }}
      >
        <Marker position={coordinates} title={location} animation={google.maps.Animation.DROP} />
      </GoogleMap>
    </div>
  );
};
