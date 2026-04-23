'use client';

import React from 'react';
import { Login } from '@/components/Login';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const router = useRouter();

  const handleLoginSuccess = () => {
    // Redirigir al perfil o a la home tras login exitoso
    router.push('/perfil');
  };

  return <Login onLoginSuccess={handleLoginSuccess} />;
}
