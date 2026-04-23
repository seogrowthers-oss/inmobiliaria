'use client';

import React, { useState } from 'react';
import { Mail, Lock, Eye, EyeOff, ArrowRight, User, Phone } from 'lucide-react';
import Link from 'next/link';

interface RegisterFormProps {
  onRegisterSuccess: () => void;
}

export const RegisterForm: React.FC<RegisterFormProps> = ({ onRegisterSuccess }) => {
  const [showPassword, setShowPassword] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      alert('Las contraseñas no coinciden');
      return;
    }
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      onRegisterSuccess();
    }, 1500);
  };

  return (
    <div className="min-h-[calc(100vh-80px)] flex flex-col md:flex-row animate-fade-in">
      {/* Left Side - Branding (Shared style with Login) */}
      <div className="hidden md:flex md:w-1/2 lg:w-2/5 bg-gray-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center bg-branding-register"></div>
        <div className="absolute inset-0 bg-blue-900/70 mix-blend-multiply"></div>
        <div className="relative z-10 p-12 flex flex-col justify-center text-white h-full">
          <div className="mb-12">
            <Link
              href="/"
              className="text-4xl font-extrabold tracking-tighter flex items-center mb-6 group cursor-pointer"
            >
              <span className="text-red-500 mr-2 group-hover:rotate-12 transition-transform">
                {'///'}
              </span>
              InmoFuture
            </Link>
            <h2 className="text-5xl font-black leading-[1.1] tracking-tight mb-6">
              Sé parte del <span className="text-red-500">futuro</span> inmobiliario.
            </h2>
            <p className="text-blue-100 text-lg max-w-md leading-relaxed opacity-80">
              Crea tu cuenta hoy y accede a las mejores propiedades de Neuquén antes que nadie.
            </p>
          </div>

          <div className="space-y-6">
            <div className="flex items-center space-x-4 bg-white/5 p-4 rounded-2xl backdrop-blur-md border border-white/10">
              <div className="text-2xl">📈</div>
              <div>
                <p className="font-bold">Análisis de Mercado</p>
                <p className="text-sm text-blue-200">Datos en tiempo real para tus inversiones.</p>
              </div>
            </div>
            <div className="flex items-center space-x-4 bg-white/5 p-4 rounded-2xl backdrop-blur-md border border-white/10">
              <div className="text-2xl">🤝</div>
              <div>
                <p className="font-bold">Asesoría VIP</p>
                <p className="text-sm text-blue-200">Agentes dedicados a tu búsqueda.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side - Register Form */}
      <div className="w-full md:w-1/2 lg:w-3/5 bg-white p-8 md:p-20 overflow-y-auto">
        <div className="max-w-xl mx-auto w-full">
          <div className="mb-12">
            <h3 className="text-4xl font-black text-gray-900 mb-4 tracking-tight">Crear Cuenta</h3>
            <p className="text-gray-500 text-lg">
              Completá tus datos para comenzar tu experiencia premium.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">
                  Nombre Completo
                </label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400 group-focus-within:text-blue-900 transition-colors">
                    <User className="h-5 w-5" />
                  </div>
                  <input
                    type="text"
                    required
                    className="block w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-blue-900/10 focus:border-blue-900 focus:bg-white outline-none transition-all"
                    placeholder="Juan Pérez"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">
                  Teléfono
                </label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400 group-focus-within:text-blue-900 transition-colors">
                    <Phone className="h-5 w-5" />
                  </div>
                  <input
                    type="tel"
                    required
                    className="block w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-blue-900/10 focus:border-blue-900 focus:bg-white outline-none transition-all"
                    placeholder="+54 299 000-0000"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">
                Email Profesional
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400 group-focus-within:text-blue-900 transition-colors">
                  <Mail className="h-5 w-5" />
                </div>
                <input
                  type="email"
                  required
                  className="block w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-blue-900/10 focus:border-blue-900 focus:bg-white outline-none transition-all"
                  placeholder="nombre@ejemplo.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">
                  Contraseña
                </label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400 group-focus-within:text-blue-900 transition-colors">
                    <Lock className="h-5 w-5" />
                  </div>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    className="block w-full pl-12 pr-12 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-blue-900/10 focus:border-blue-900 focus:bg-white outline-none transition-all"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                  <button
                    type="button"
                    className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-blue-900 transition-colors"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">
                  Confirmar
                </label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400 group-focus-within:text-blue-900 transition-colors">
                    <Lock className="h-5 w-5" />
                  </div>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    className="block w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-blue-900/10 focus:border-blue-900 focus:bg-white outline-none transition-all"
                    placeholder="••••••••"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                  />
                </div>
              </div>
            </div>

            <div className="flex items-start space-x-3 pt-2">
              <input
                type="checkbox"
                id="terms"
                required
                className="mt-1 h-4 w-4 text-blue-900 border-gray-300 rounded focus:ring-blue-900"
              />
              <label htmlFor="terms" className="text-sm text-gray-500">
                Acepto los{' '}
                <Link href="#" className="text-blue-900 font-bold hover:underline">
                  Términos y Condiciones
                </Link>{' '}
                y la{' '}
                <Link href="#" className="text-blue-900 font-bold hover:underline">
                  Política de Privacidad
                </Link>
                .
              </label>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full flex justify-center items-center bg-blue-900 hover:bg-blue-800 text-white font-bold py-5 px-4 rounded-2xl transition-all transform hover:scale-[1.02] active:scale-[0.98] shadow-xl shadow-blue-900/20 disabled:opacity-70 disabled:cursor-not-allowed group"
            >
              {isLoading ? (
                <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              ) : (
                <>
                  Crear Cuenta{' '}
                  <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                </>
              )}
            </button>
          </form>

          <div className="mt-10 text-center">
            <p className="text-gray-500">
              ¿Ya tenés cuenta?{' '}
              <Link
                href="/login"
                className="font-black text-blue-900 hover:text-red-600 transition-colors"
              >
                Iniciá Sesión
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
