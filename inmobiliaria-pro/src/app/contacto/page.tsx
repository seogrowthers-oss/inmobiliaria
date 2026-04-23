'use client';

import React from 'react';
import { ContactForm } from '@/components/ContactForm';
import { Mail, Phone, MapPin, Clock, MessageSquare, ShieldCheck } from 'lucide-react';

export default function Contacto() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-[#0A192F] text-white py-24 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-red-600/10 skew-x-12 transform translate-x-32"></div>
        <div className="container mx-auto px-4 relative z-10">
          <h1 className="text-4xl md:text-6xl font-extrabold mb-6 tracking-tighter">
            Estamos para <span className="text-red-500">ayudarte</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl leading-relaxed">
            Ya sea que estés buscando comprar, alquilar o invertir en nuevos emprendimientos, nuestro equipo de expertos está listo para asesorarte en cada paso del camino.
          </p>
        </div>
      </section>

      {/* Info & Form Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            
            {/* Left side: Contact info */}
            <div className="space-y-12">
              <div>
                <h2 className="text-3xl font-bold text-blue-900 mb-8">Información de Contacto</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  
                  <div className="flex items-start space-x-4">
                    <div className="bg-red-50 p-3 rounded-xl text-red-600">
                      <Phone size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-blue-900 mb-1">Teléfono</h4>
                      <p className="text-gray-600 text-sm">+54 11 4567-8900</p>
                      <p className="text-gray-600 text-sm">Lunes a Viernes, 9hs a 18hs</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="bg-red-50 p-3 rounded-xl text-red-600">
                      <Mail size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-blue-900 mb-1">Email</h4>
                      <p className="text-gray-600 text-sm">info@inmofuture.com</p>
                      <p className="text-gray-600 text-sm">ventas@inmofuture.com</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="bg-red-50 p-3 rounded-xl text-red-600">
                      <MapPin size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-blue-900 mb-1">Oficina Central</h4>
                      <p className="text-gray-600 text-sm">Av. Libertador 1234, Puerto Madero</p>
                      <p className="text-gray-600 text-sm">CABA, Argentina</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="bg-red-50 p-3 rounded-xl text-red-600">
                      <Clock size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-blue-900 mb-1">Horarios</h4>
                      <p className="text-gray-600 text-sm">Lun-Vie: 9:00 - 18:30</p>
                      <p className="text-gray-600 text-sm">Sábados: 10:00 - 13:00</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Value Props */}
              <div className="bg-gray-50 p-8 rounded-2xl border border-gray-100">
                <h3 className="text-xl font-bold text-blue-900 mb-6">¿Por qué elegir InmoFuture?</h3>
                <div className="space-y-6">
                  <div className="flex items-center space-x-4">
                    <ShieldCheck className="text-green-500 shrink-0" size={24} />
                    <p className="text-gray-700 text-sm"><span className="font-bold">Seguridad Jurídica:</span> Todas nuestras operaciones están respaldadas por expertos legales.</p>
                  </div>
                  <div className="flex items-center space-x-4">
                    <MessageSquare className="text-blue-500 shrink-0" size={24} />
                    <p className="text-gray-700 text-sm"><span className="font-bold">Atención 24/7:</span> Nuestro chatbot inteligente y asesores están siempre disponibles.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right side: Contact Form */}
            <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 border border-gray-100">
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-blue-900 mb-2">Envíanos un mensaje</h2>
                <p className="text-gray-500">Te responderemos en menos de 24 horas hábiles.</p>
              </div>
              <ContactForm />
            </div>

          </div>
        </div>
      </section>

      {/* Map Placeholder */}
      <section className="h-96 w-full bg-gray-200 relative">
        <div className="absolute inset-0 bg-[url('https://api.mapbox.com/styles/v1/mapbox/light-v10/static/-58.367,-34.617,14,0/1200x400?access_token=pk.eyJ1IjoiZGVsbGF2YWxlbnRpbmEiLCJhIjoiY2xwYnh6ZW16MDBiaDJxbzZzdzZzdzZzZCJ9.xxxx')] bg-cover bg-center"></div>
        <div className="absolute inset-0 bg-blue-900/10 flex items-center justify-center">
          <div className="bg-white p-4 rounded-xl shadow-lg border border-gray-100 flex items-center space-x-3">
            <div className="bg-red-600 p-2 rounded-full text-white">
              <MapPin size={20} />
            </div>
            <span className="font-bold text-blue-900">Nuestra Ubicación en Puerto Madero</span>
          </div>
        </div>
      </section>
    </div>
  );
}
