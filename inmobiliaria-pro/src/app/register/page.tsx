'use client';

import React from 'react';
import { RegisterForm } from '@/components/RegisterForm';
import { useRouter } from 'next/navigation';

export default function RegisterPage() {
  const router = useRouter();

  const handleRegisterSuccess = () => {
    // Redirigir al perfil o a la home tras registro exitoso
    router.push('/perfil');
  };

  return <RegisterForm onRegisterSuccess={handleRegisterSuccess} />;
}
