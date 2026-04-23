'use client';

import React from 'react';
import { BuyPage } from '@/components/BuyPage';
import { Property } from '@/types';
import { useRouter } from 'next/navigation';

export default function ComprarRootPage() {
  const router = useRouter();

  const handlePropertyClick = (property: Property) => {
    router.push(`/propiedades/${property.id}`);
  };

  return <BuyPage onPropertyClick={handlePropertyClick} />;
}
