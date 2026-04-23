'use client';

import React from 'react';
import { RentPage } from '@/components/RentPage';
import { Property } from '@/types';
import { useRouter } from 'next/navigation';

export default function AlquilarRootPage() {
  const router = useRouter();

  const handlePropertyClick = (property: Property) => {
    router.push(`/propiedades/${property.id}`);
  };

  return <RentPage onPropertyClick={handlePropertyClick} />;
}
