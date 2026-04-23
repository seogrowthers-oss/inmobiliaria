'use client';

import React from 'react';
import { DevelopmentsPage } from '@/components/DevelopmentsPage';
import { Development } from '@/types';

export default function Emprendimientos() {
  const handleDevelopmentClick = (development: Development) => {
    console.log('Selected development:', development);
    // Aquí se implementaría la navegación al detalle del emprendimiento
  };

  return <DevelopmentsPage onDevelopmentClick={handleDevelopmentClick} />;
}
