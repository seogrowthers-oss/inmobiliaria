'use client';

import React, { useState } from 'react';
import {
  User,
  Settings,
  Heart,
  Bell,
  LogOut,
  Edit2,
  Shield,
  CreditCard,
  ChevronRight,
  ExternalLink,
} from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

export const UserProfile: React.FC = () => {
  const [activeTab, setActiveTab] = useState('overview');

  const userData = {
    name: 'Juan Pérez',
    email: 'juan.perez@ejemplo.com',
    memberSince: 'Marzo 2024',
    photo:
      'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200',
    stats: {
      favorites: 12,
      searches: 45,
      contacts: 3,
    },
  };

  const favoriteProperties = [
    {
      id: '1',
      title: 'Casa Moderna con Piscina',
      price: 450000,
      image:
        'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=400',
    },
    {
      id: '2',
      title: 'Departamento Minimalista',
      price: 235000,
      image:
        'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=400',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar Navigation */}
      <aside className="w-80 bg-white border-r border-gray-100 hidden lg:flex flex-col sticky top-20 h-[calc(100vh-80px)]">
        <div className="p-8">
          <div className="flex items-center space-x-4 mb-10">
            <div className="relative group">
              <div className="w-16 h-16 relative">
                <Image
                  src={userData.photo}
                  alt={userData.name}
                  fill
                  className="rounded-2xl object-cover ring-4 ring-gray-50 group-hover:ring-blue-50 transition-all shadow-sm"
                  title="Foto de perfil"
                />
              </div>
              <button
                className="absolute -bottom-1 -right-1 bg-blue-900 text-white p-1.5 rounded-lg shadow-xl border-2 border-white hover:bg-red-600 transition-colors"
                title="Cambiar foto de perfil"
              >
                <Edit2 size={12} />
              </button>
            </div>
            <div>
              <h3 className="font-black text-gray-900 leading-tight">{userData.name}</h3>
              <p className="text-xs text-gray-400 font-bold uppercase tracking-widest mt-1">
                Miembro Premium
              </p>
            </div>
          </div>

          <nav className="space-y-2">
            <button
              onClick={() => setActiveTab('overview')}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all font-bold text-sm ${activeTab === 'overview' ? 'bg-blue-900 text-white shadow-lg shadow-blue-900/20' : 'text-gray-500 hover:bg-gray-50'}`}
            >
              <User size={18} />
              <span>Resumen</span>
            </button>
            <button
              onClick={() => setActiveTab('favorites')}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all font-bold text-sm ${activeTab === 'favorites' ? 'bg-blue-900 text-white shadow-lg shadow-blue-900/20' : 'text-gray-500 hover:bg-gray-50'}`}
            >
              <Heart size={18} />
              <span>Favoritos</span>
            </button>
            <button
              onClick={() => setActiveTab('notifications')}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all font-bold text-sm ${activeTab === 'notifications' ? 'bg-blue-900 text-white shadow-lg shadow-blue-900/20' : 'text-gray-500 hover:bg-gray-50'}`}
            >
              <Bell size={18} />
              <span>Notificaciones</span>
              <span className="ml-auto bg-red-500 text-white text-[10px] px-1.5 py-0.5 rounded-full">
                3
              </span>
            </button>
            <button
              onClick={() => setActiveTab('settings')}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all font-bold text-sm ${activeTab === 'settings' ? 'bg-blue-900 text-white shadow-lg shadow-blue-900/20' : 'text-gray-500 hover:bg-gray-50'}`}
            >
              <Settings size={18} />
              <span>Configuración</span>
            </button>
          </nav>

          <div className="mt-auto pt-10">
            <button className="w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-red-600 hover:bg-red-50 transition-all font-bold text-sm">
              <LogOut size={18} />
              <span>Cerrar Sesión</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-grow p-4 md:p-12 overflow-y-auto">
        <div className="max-w-5xl mx-auto">
          {activeTab === 'overview' && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <header className="mb-12">
                <h1 className="text-4xl font-black text-gray-900 mb-2 tracking-tight">
                  ¡Hola de nuevo, {userData.name.split(' ')[0]}!
                </h1>
                <p className="text-gray-500">
                  Aquí tenés un resumen de tu actividad y propiedades recomendadas.
                </p>
              </header>

              {/* Stats Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex items-center space-x-4">
                  <div className="bg-blue-50 p-4 rounded-2xl text-blue-900">
                    <Heart size={24} />
                  </div>
                  <div>
                    <p className="text-3xl font-black text-gray-900">{userData.stats.favorites}</p>
                    <p className="text-xs text-gray-400 font-bold uppercase tracking-wider">
                      Favoritos
                    </p>
                  </div>
                </div>
                <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex items-center space-x-4">
                  <div className="bg-red-50 p-4 rounded-2xl text-red-600">
                    <Bell size={24} />
                  </div>
                  <div>
                    <p className="text-3xl font-black text-gray-900">{userData.stats.searches}</p>
                    <p className="text-xs text-gray-400 font-bold uppercase tracking-wider">
                      Búsquedas
                    </p>
                  </div>
                </div>
                <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex items-center space-x-4">
                  <div className="bg-green-50 p-4 rounded-2xl text-green-600">
                    <Shield size={24} />
                  </div>
                  <div>
                    <p className="text-3xl font-black text-gray-900">{userData.stats.contacts}</p>
                    <p className="text-xs text-gray-400 font-bold uppercase tracking-wider">
                      Contactos
                    </p>
                  </div>
                </div>
              </div>

              {/* Favorites Preview */}
              <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden mb-12">
                <div className="p-8 border-b border-gray-50 flex justify-between items-center">
                  <h3 className="text-xl font-black text-gray-900">Últimos Favoritos</h3>
                  <button
                    onClick={() => setActiveTab('favorites')}
                    className="text-blue-900 text-sm font-bold hover:underline flex items-center"
                  >
                    Ver todos <ChevronRight size={16} />
                  </button>
                </div>
                <div className="divide-y divide-gray-50">
                  {favoriteProperties.map((prop) => (
                    <div
                      key={prop.id}
                      className="p-6 flex items-center group hover:bg-gray-50 transition-colors"
                    >
                      <div className="w-20 h-20 relative mr-6">
                        <Image
                          src={prop.image}
                          alt={prop.title}
                          fill
                          className="rounded-2xl object-cover shadow-sm"
                          title={prop.title}
                        />
                      </div>
                      <div className="flex-grow">
                        <h4 className="font-bold text-gray-900 group-hover:text-blue-900 transition-colors">
                          {prop.title}
                        </h4>
                        <p className="text-blue-900 font-black text-lg">
                          USD {prop.price.toLocaleString()}
                        </p>
                      </div>
                      <Link
                        href={`/propiedades/${prop.id}`}
                        className="bg-gray-100 p-3 rounded-xl text-gray-600 hover:bg-blue-900 hover:text-white transition-all"
                      >
                        <ExternalLink size={18} />
                      </Link>
                    </div>
                  ))}
                </div>
              </div>

              {/* Security & Plan */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-gradient-to-br from-blue-900 to-blue-800 p-8 rounded-3xl text-white shadow-xl">
                  <div className="flex justify-between items-start mb-6">
                    <div className="bg-white/20 p-3 rounded-2xl backdrop-blur-md">
                      <Shield size={24} />
                    </div>
                    <span className="text-[10px] font-black uppercase tracking-[3px] bg-red-600 px-3 py-1 rounded-full">
                      Pro
                    </span>
                  </div>
                  <h3 className="text-2xl font-black mb-2">Seguridad de Cuenta</h3>
                  <p className="text-blue-200 text-sm mb-6 leading-relaxed">
                    Tu cuenta está protegida con autenticación de dos factores. Mantén tus datos
                    seguros.
                  </p>
                  <button className="w-full bg-white text-blue-900 font-bold py-3 rounded-xl hover:bg-blue-50 transition-colors text-sm">
                    Ver ajustes de seguridad
                  </button>
                </div>

                <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
                  <div className="flex items-center space-x-4 mb-6">
                    <div className="bg-gray-50 p-3 rounded-2xl">
                      <CreditCard size={24} className="text-gray-400" />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900">Métodos de Pago</h4>
                      <p className="text-xs text-gray-400">Administra tu suscripción</p>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="p-4 bg-gray-50 rounded-2xl flex items-center">
                      <div className="w-10 h-6 bg-blue-900 rounded mr-4"></div>
                      <span className="text-sm font-bold text-gray-700">VISA **** 4567</span>
                      <span className="ml-auto text-[10px] font-bold text-gray-400 uppercase">
                        Principal
                      </span>
                    </div>
                    <button className="w-full border-2 border-dashed border-gray-200 text-gray-400 font-bold py-3 rounded-xl hover:border-gray-300 hover:text-gray-500 transition-all text-sm">
                      + Agregar nuevo método
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'favorites' && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <header className="mb-12 flex justify-between items-end">
                <div>
                  <h1 className="text-4xl font-black text-gray-900 mb-2 tracking-tight">
                    Mis Favoritos
                  </h1>
                  <p className="text-gray-500">
                    Tenés {userData.stats.favorites} propiedades guardadas.
                  </p>
                </div>
                <button className="bg-blue-900 text-white font-bold py-3 px-6 rounded-2xl hover:bg-blue-800 transition-all shadow-lg text-sm">
                  Comparar seleccionadas
                </button>
              </header>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {favoriteProperties.map((prop) => (
                  <div
                    key={prop.id}
                    className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 group"
                  >
                    <div className="relative h-64 overflow-hidden">
                      <Image
                        src={prop.image}
                        alt={prop.title}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                        title={prop.title}
                      />
                      <button
                        className="absolute top-4 right-4 bg-white/90 backdrop-blur-md p-3 rounded-2xl text-red-600 shadow-xl hover:bg-red-600 hover:text-white transition-all"
                        title="Eliminar de favoritos"
                      >
                        <Heart size={20} fill="currentColor" />
                      </button>
                    </div>
                    <div className="p-6">
                      <h3 className="text-xl font-bold text-gray-900 mb-2">{prop.title}</h3>
                      <p className="text-2xl font-black text-blue-900 mb-4">
                        USD {prop.price.toLocaleString()}
                      </p>
                      <Link
                        href={`/propiedades/${prop.id}`}
                        className="w-full block text-center bg-gray-50 hover:bg-blue-900 hover:text-white text-gray-600 font-bold py-3 rounded-xl transition-all"
                      >
                        Ver Propiedad
                      </Link>
                    </div>
                  </div>
                ))}
                <div className="border-2 border-dashed border-gray-200 rounded-3xl flex flex-col items-center justify-center p-12 text-center group cursor-pointer hover:bg-white hover:border-blue-900/20 transition-all">
                  <div className="w-16 h-16 bg-gray-50 rounded-2xl flex items-center justify-center mb-4 group-hover:bg-blue-50 transition-all">
                    <Heart
                      size={32}
                      className="text-gray-300 group-hover:text-blue-900 transition-all"
                    />
                  </div>
                  <h4 className="font-bold text-gray-400 group-hover:text-blue-900 transition-all">
                    ¡Agregá más!
                  </h4>
                  <p className="text-xs text-gray-400 mt-2">Seguí explorando el catálogo</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};
