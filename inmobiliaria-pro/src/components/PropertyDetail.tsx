'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Property } from '../types';
import {
  ArrowLeft,
  MapPin,
  Bed,
  Bath,
  Share2,
  Printer,
  CheckCircle,
  Phone,
  MessageCircle,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Calendar,
  Compass,
  Layers,
  Home,
  Info,
  Mail,
} from 'lucide-react';
import { PropertyMap } from './PropertyMap';

interface PropertyDetailProps {
  property: Property;
  onBack: () => void;
}

export const PropertyDetail: React.FC<PropertyDetailProps> = ({ property, onBack }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [formData, setFormData] = useState({
    nombre: '',
    telefono: '',
    celular: '',
    email: '',
    mensaje: `Estoy interesado en esta propiedad: ${property.title}`,
  });

  const galleryImages =
    property.images && property.images.length > 0 ? property.images : [property.imageUrl];

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev === galleryImages.length - 1 ? 0 : prev + 1));
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev === 0 ? galleryImages.length - 1 : prev - 1));
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Consulta enviada con éxito. Un asesor se pondrá en contacto pronto.');
  };

  return (
    <div className="animate-fade-in bg-white min-h-screen">
      {/* Top Header / Breadcrumbs */}
      <div className="border-b border-gray-100 py-4 sticky top-16 bg-white/80 backdrop-blur-md z-30">
        <div className="container mx-auto px-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <button
              onClick={onBack}
              className="flex items-center text-gray-500 hover:text-blue-900 transition-colors"
              title="Volver a la lista"
            >
              <ArrowLeft className="w-5 h-5 mr-1" />
              <span className="hidden sm:inline font-medium">Volver</span>
            </button>
            <div className="h-4 w-px bg-gray-200"></div>
            <h1 className="text-xl font-bold text-gray-900 line-clamp-1">{property.title}</h1>
          </div>
          <div className="flex gap-2">
            <button
              className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-600"
              title="Compartir propiedad"
            >
              <Share2 className="w-5 h-5" />
            </button>
            <button
              className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-600"
              title="Imprimir ficha"
            >
              <Printer className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-12">
          {/* LEFT COLUMN: Main Info & Gallery */}
          <div className="lg:w-2/3 space-y-12">
            {/* Header Info */}
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <span
                  className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider ${
                    property.operation === 'Rent'
                      ? 'bg-teal-500 text-white'
                      : 'bg-red-600 text-white'
                  }`}
                >
                  {property.operation === 'Rent' ? 'ALQUILER' : 'VENTA'}
                </span>
                <span className="text-gray-400 text-sm font-medium">
                  Ref: {property.id.padStart(6, '0')}
                </span>
              </div>

              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                  <h2 className="text-4xl font-extrabold text-gray-900 leading-tight">
                    {property.title}
                  </h2>
                  <div className="flex items-center text-gray-500 mt-2">
                    <MapPin className="w-4 h-4 mr-2 text-red-500" />
                    <span className="font-medium">{property.address || property.location}</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-4xl font-black text-blue-900">
                    {property.currency} {property.price.toLocaleString('es-AR')}
                  </div>
                  {property.expenses && (
                    <div className="text-gray-500 font-medium text-sm mt-1">
                      + Expensas: {property.currency} {property.expenses.toLocaleString('es-AR')}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Gallery Section */}
            <div className="space-y-4">
              <div className="relative aspect-[16/9] rounded-2xl overflow-hidden shadow-2xl group bg-gray-100">
                <Image
                  src={galleryImages[currentImageIndex]}
                  alt={property.title}
                  fill
                  className="object-cover"
                  priority={currentImageIndex === 0}
                />

                {/* Navigation Arrows */}
                <button
                  onClick={prevImage}
                  className="absolute left-6 top-1/2 -translate-y-1/2 bg-white/90 p-3 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-all hover:scale-110"
                  title="Imagen anterior"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button
                  onClick={nextImage}
                  className="absolute right-6 top-1/2 -translate-y-1/2 bg-white/90 p-3 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-all hover:scale-110"
                  title="Imagen siguiente"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>

                <div className="absolute bottom-6 right-6 bg-black/60 backdrop-blur-md text-white px-4 py-2 rounded-lg text-sm font-bold">
                  {currentImageIndex + 1} / {galleryImages.length}
                </div>
              </div>

              {/* Thumbnails */}
              <div className="grid grid-cols-5 gap-4">
                {galleryImages.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentImageIndex(idx)}
                    className={`aspect-video rounded-xl overflow-hidden border-4 transition-all ${
                      currentImageIndex === idx
                        ? 'border-blue-900'
                        : 'border-transparent opacity-60 hover:opacity-100'
                    }`}
                    title={`Ver imagen ${idx + 1}`}
                  >
                    <div className="relative w-full h-full">
                      <Image src={img} alt={`Miniatura ${idx + 1}`} fill className="object-cover" />
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Section: Información Básica */}
            <section className="space-y-6">
              <div className="flex items-center gap-3 border-b-2 border-gray-100 pb-2">
                <Info className="w-6 h-6 text-blue-900" />
                <h3 className="text-xl font-bold text-gray-900 uppercase tracking-wide">
                  Información Básica
                </h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-6 gap-x-12">
                <InfoItem
                  label="Ambientes"
                  value={property.environments?.length || property.beds + 1}
                  icon={<Layers className="w-4 h-4" />}
                />
                <InfoItem
                  label="Dormitorios"
                  value={property.beds}
                  icon={<Bed className="w-4 h-4" />}
                />
                <InfoItem
                  label="Baños"
                  value={property.baths}
                  icon={<Bath className="w-4 h-4" />}
                />
                <InfoItem
                  label="Condición"
                  value={property.condition || 'Muy Bueno'}
                  icon={<CheckCircle className="w-4 h-4" />}
                />
                <InfoItem
                  label="Antigüedad"
                  value={
                    typeof property.age === 'number'
                      ? `${property.age} Años`
                      : property.age || '10 Años'
                  }
                  icon={<Calendar className="w-4 h-4" />}
                />
                <InfoItem
                  label="Orientación"
                  value={property.orientation || 'Norte'}
                  icon={<Compass className="w-4 h-4" />}
                />
                <InfoItem
                  label="Disposición"
                  value={property.disposition || 'Frente'}
                  icon={<Home className="w-4 h-4" />}
                />
                <InfoItem
                  label="Apto Profesional"
                  value={property.professionalApto ? 'Si' : 'No'}
                  icon={<CheckCircle className="w-4 h-4" />}
                />
              </div>
            </section>

            {/* Section: Superficies y Medidas */}
            <section className="space-y-6">
              <div className="flex items-center gap-3 border-b-2 border-gray-100 pb-2">
                <Maximize2 className="w-6 h-6 text-blue-900" />
                <h3 className="text-xl font-bold text-gray-900 uppercase tracking-wide">
                  Superficies y Medidas
                </h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-y-6 gap-x-12">
                <InfoItem label="Cubierta" value={`${property.sqft} m²`} />
                <InfoItem
                  label="Total Construido"
                  value={`${property.totalSqft || property.sqft} m²`}
                />
              </div>
            </section>

            {/* Section: Descripción */}
            <section className="space-y-6">
              <div className="flex items-center gap-3 border-b-2 border-gray-100 pb-2">
                <h3 className="text-xl font-bold text-gray-900 uppercase tracking-wide">
                  Descripción
                </h3>
              </div>
              <div className="prose prose-lg max-w-none text-gray-600 leading-relaxed">
                {property.description}
                {!property.description.includes('Lorem') && (
                  <p className="mt-4">
                    Ubicado en una de las zonas más demandadas, este inmueble destaca por su
                    luminosidad y distribución eficiente. Ideal tanto para vivienda familiar como
                    para inversión, ofreciendo una excelente relación costo-beneficio y cercanía a
                    medios de transporte, comercios y espacios verdes.
                  </p>
                )}
              </div>
            </section>

            {/* Render Rent Specific Info */}
            {property.operation === 'Rent' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <section className="space-y-4">
                  <h3 className="text-lg font-bold text-gray-900 uppercase underline decoration-blue-900 decoration-2 underline-offset-8">
                    REQUISITOS:
                  </h3>
                  <ul className="space-y-2">
                    {(
                      property.requirements || [
                        'Demostración de ingresos comprobables.',
                        'Garantía propietaria o Seguro de caución.',
                        'Ajuste trimestral por índice ICL.',
                      ]
                    ).map((req, i) => (
                      <li key={i} className="text-gray-600 flex items-start gap-2">
                        <span className="text-blue-900 font-bold">•</span> {req}
                      </li>
                    ))}
                  </ul>
                </section>
                <section className="space-y-4">
                  <h3 className="text-lg font-bold text-gray-900 uppercase underline decoration-blue-900 decoration-2 underline-offset-8">
                    COSTOS DE INGRESO:
                  </h3>
                  <ul className="space-y-2">
                    {(
                      property.entranceCosts || [
                        'Mes de alquiler adelantado.',
                        'Mes de depósito en garantía.',
                        'Honorarios profesionales.',
                      ]
                    ).map((cost, i) => (
                      <li key={i} className="text-gray-600 flex items-start gap-2">
                        <span className="text-blue-900 font-bold">•</span> {cost}
                      </li>
                    ))}
                  </ul>
                </section>
              </div>
            )}

            {/* Detailed Lists: Services, Ambientes, Adicionales */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 pt-8">
              <ListSection
                title="Servicios"
                items={
                  property.services || [
                    'Agua Corriente',
                    'Gas Natural',
                    'Electricidad',
                    'Internet',
                    'Cable',
                  ]
                }
              />
              <ListSection
                title="Ambientes"
                items={
                  property.environments || ['Cocina', 'Comedor', 'Living', 'Balcón', 'Dormitorio']
                }
              />
              <ListSection
                title="Adicionales"
                items={
                  property.additionalInfo || [
                    'Calefacción',
                    'Luminoso',
                    'Parrilla',
                    'Aire Acondicionado',
                  ]
                }
              />
            </div>

            {/* Section: Ubicación */}
            <section className="space-y-6 pt-8">
              <div className="flex items-center gap-3 border-b-2 border-gray-100 pb-2">
                <MapPin className="w-6 h-6 text-blue-900" />
                <h3 className="text-xl font-bold text-gray-900 uppercase tracking-wide">
                  Ubicación
                </h3>
              </div>
              <PropertyMap location={property.location} coordinates={property.coordinates} />
            </section>
          </div>

          {/* RIGHT COLUMN: Sidebar Form & Stats */}
          <div className="lg:w-1/3">
            <div className="sticky top-32 space-y-8">
              {/* Stats Card (Red Header like in the image) */}
              <div className="bg-white rounded-xl shadow-2xl overflow-hidden border border-gray-100">
                <div className="bg-red-600 text-white px-6 py-4">
                  <h3 className="font-bold uppercase tracking-widest text-sm">
                    Detalles de la Propiedad
                  </h3>
                </div>
                <div className="p-6">
                  <div className="grid grid-cols-2 gap-y-6">
                    <SidebarItem label="Tipo de Propiedad" value={property.type} />
                    <SidebarItem label="Ubicación" value={property.location.split(',')[0]} />
                    <SidebarItem label="Sup. Cubierta" value={`${property.sqft} m²`} />
                    <SidebarItem
                      label="Ambientes"
                      value={property.environments?.length || property.beds + 1}
                    />
                    <SidebarItem
                      label="Sup. Total"
                      value={`${property.totalSqft || property.sqft} m²`}
                    />
                    <SidebarItem label="Dormitorios" value={property.beds} />
                    <SidebarItem
                      label="Apto Profesional"
                      value={property.professionalApto ? 'Si' : 'No'}
                    />
                  </div>
                </div>
              </div>

              {/* Contact Form Card */}
              <div className="bg-white rounded-xl shadow-2xl overflow-hidden border border-gray-100">
                <div className="bg-gray-100 px-6 py-4 border-b border-gray-200">
                  <h3 className="font-bold text-gray-800">Contacto</h3>
                </div>
                <form onSubmit={handleSubmit} className="p-6 space-y-4">
                  <FormInput
                    label="Nombre"
                    name="nombre"
                    value={formData.nombre}
                    onChange={handleInputChange}
                  />
                  <FormInput
                    label="Teléfono"
                    name="telefono"
                    value={formData.telefono}
                    onChange={handleInputChange}
                  />
                  <FormInput
                    label="Celular"
                    name="celular"
                    value={formData.celular}
                    onChange={handleInputChange}
                  />
                  <FormInput
                    label="Email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleInputChange}
                  />
                  <div>
                    <label
                      htmlFor="mensaje"
                      className="block text-xs font-bold text-gray-500 uppercase mb-1"
                    >
                      Mensaje
                    </label>
                    <textarea
                      id="mensaje"
                      name="mensaje"
                      value={formData.mensaje}
                      onChange={handleInputChange}
                      rows={4}
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-900 focus:border-transparent transition-all outline-none text-sm resize-none"
                    ></textarea>
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-blue-900 hover:bg-blue-800 text-white font-bold py-4 rounded-lg transition-all transform hover:scale-[1.02] active:scale-95 shadow-lg"
                    title="Enviar formulario de consulta"
                  >
                    ENVIAR CONSULTA
                  </button>
                </form>
              </div>

              {/* Agent & Office Card */}
              <div className="space-y-4">
                <div className="bg-white rounded-3xl border border-gray-100 shadow-[0_20px_50px_rgba(0,0,0,0.1)] overflow-hidden group transition-all hover:shadow-[0_20px_60px_rgba(0,0,0,0.15)]">
                  {/* Agent Header with elegant gradient */}
                  <div className="bg-gradient-to-br from-[#0A192F] via-[#112240] to-[#0A192F] p-8 text-white relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full blur-3xl -mr-16 -mt-16"></div>
                    <div className="flex flex-col items-center text-center">
                      <div className="relative mb-4">
                        <div className="absolute inset-0 bg-blue-500 rounded-3xl blur-xl opacity-20 group-hover:opacity-40 transition-opacity"></div>
                        <div className="relative w-32 h-32 rounded-3xl overflow-hidden border-4 border-white/10 shadow-2xl z-10">
                          <Image
                            src={property.agent.photo}
                            alt={property.agent.name}
                            fill
                            className="object-cover"
                          />
                        </div>
                        <div className="absolute -bottom-2 -right-2 bg-green-500 w-8 h-8 rounded-full border-4 border-[#112240] shadow-lg z-20 flex items-center justify-center">
                          <div className="w-3 h-3 bg-white rounded-full animate-ping"></div>
                        </div>
                      </div>
                      <div className="relative z-10">
                        <span className="inline-block px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-[10px] font-bold uppercase tracking-[0.2em] mb-2 backdrop-blur-sm border border-blue-500/30">
                          Asesor Senior
                        </span>
                        <h4 className="text-3xl font-black tracking-tight mb-1">
                          {property.agent.name}
                        </h4>
                        <p className="text-gray-400 text-sm font-medium">
                          Especialista en Real Estate
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Contact Buttons Section */}
                  <div className="p-8 space-y-4 bg-white">
                    <div className="grid grid-cols-1 gap-4">
                      {/* Principal WhatsApp Button with Pulse Effect */}
                      <a
                        href={`https://wa.me/${property.agent.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(`Hola ${property.agent.name}, me interesa la propiedad "${property.title}" en ${property.location}. Por favor, ¿podrías darme más información?`)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="relative flex items-center justify-center gap-3 w-full bg-[#25D366] hover:bg-[#20ba56] text-white font-black py-5 rounded-2xl transition-all transform hover:scale-[1.03] active:scale-95 shadow-[0_10px_20px_rgba(37,211,102,0.3)] group/wa"
                      >
                        <div className="absolute inset-0 rounded-2xl bg-[#25D366] animate-pulse opacity-20 group-hover/wa:opacity-0 transition-opacity"></div>
                        <MessageCircle className="w-7 h-7 fill-current relative z-10" />
                        <span className="text-xl relative z-10">WHATSAPP DIRECTO</span>
                      </a>

                      {/* Phone Call Button */}
                      <a
                        href={`tel:${property.agent.phone}`}
                        className="flex items-center justify-center gap-3 w-full bg-gray-50 border-2 border-gray-100 text-[#0A192F] hover:bg-gray-100 hover:border-gray-200 font-bold py-5 rounded-2xl transition-all transform hover:scale-[1.02] active:scale-95 shadow-sm"
                      >
                        <Phone className="w-5 h-5" />
                        <span className="text-lg">LLAMAR AL AGENTE</span>
                      </a>
                    </div>

                    <div className="pt-6 border-t border-gray-50 flex items-center justify-center gap-6 text-gray-400 text-sm">
                      <div className="flex items-center gap-2 hover:text-blue-900 transition-colors cursor-pointer">
                        <Mail className="w-4 h-4" />
                        <span className="font-semibold">Enviar Email</span>
                      </div>
                      <div className="w-1.5 h-1.5 bg-gray-200 rounded-full"></div>
                      <div className="flex items-center gap-2">
                        <div className="w-2.5 h-2.5 bg-green-500 rounded-full shadow-[0_0_10px_rgba(34,197,94,0.5)]"></div>
                        <span className="font-bold text-gray-600 uppercase tracking-tighter">
                          Disponible ahora
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Office Info with darker theme */}
                <div className="bg-gray-900 p-6 rounded-2xl text-white shadow-xl flex items-center gap-6 group hover:bg-black transition-all">
                  <div className="bg-white/10 p-4 rounded-2xl group-hover:scale-110 transition-transform">
                    <Home className="w-10 h-10 text-white" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg leading-tight">Sucursal Neuquén</h4>
                    <p className="text-gray-400 text-sm mt-1">Av. Argentina 350, Neuquén</p>
                    <div className="flex gap-4 mt-4">
                      <a
                        href="tel:+542994001000"
                        className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white hover:text-black transition-all"
                        title="Llamar a la oficina"
                      >
                        <Phone className="w-5 h-5" />
                      </a>
                      <a
                        href="mailto:info@inmofuture.com"
                        className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white hover:text-black transition-all"
                        title="Enviar email a la oficina"
                      >
                        <Mail className="w-5 h-5" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Sticky Mobile Contact Bar */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-200 p-4 flex gap-3 shadow-[0_-10px_20px_rgba(0,0,0,0.05)]">
        <a
          href={`tel:${property.agent.phone}`}
          className="flex-[1] flex items-center justify-center bg-gray-50 text-gray-900 rounded-xl py-4 border border-gray-200 active:bg-gray-100 transition-colors"
          title="Llamar al agente"
        >
          <Phone className="w-6 h-6" />
        </a>
        <a
          href={`https://wa.me/${property.agent.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(`Hola ${property.agent.name}, me interesa la propiedad "${property.title}" en ${property.location}. Por favor, ¿podrías darme más información?`)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-[4] flex items-center justify-center gap-3 bg-green-600 text-white rounded-xl py-4 font-black shadow-lg shadow-green-100 active:bg-green-700 transition-colors"
          title="Contactar por WhatsApp"
        >
          <MessageCircle className="w-6 h-6" />
          <span>WHATSAPP</span>
        </a>
      </div>

      {/* Mobile spacer */}
      <div className="h-20 md:hidden"></div>
    </div>
  );
};

// Sub-components for cleaner code
const InfoItem: React.FC<{ label: string; value: string | number; icon?: React.ReactNode }> = ({
  label,
  value,
  icon,
}) => (
  <div className="flex items-start gap-3">
    {icon && <div className="text-blue-900 mt-1">{icon}</div>}
    <div>
      <span className="block text-gray-500 font-medium text-sm leading-none mb-1">{label}</span>
      <span className="text-gray-900 font-bold text-lg">{value}</span>
    </div>
  </div>
);

const SidebarItem: React.FC<{ label: string; value: string | number }> = ({ label, value }) => (
  <div>
    <span className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">
      {label}
    </span>
    <span className="text-gray-800 font-extrabold text-sm block leading-tight">{value}</span>
  </div>
);

const ListSection: React.FC<{ title: string; items: string[] }> = ({ title, items }) => (
  <div className="space-y-4">
    <h4 className="text-sm font-black text-gray-400 uppercase tracking-[0.2em]">{title}</h4>
    <ul className="space-y-2.5">
      {items.map((item, i) => (
        <li key={i} className="flex items-center gap-2.5 text-gray-700 text-sm font-medium">
          <CheckCircle className="w-4 h-4 text-teal-500 flex-shrink-0" />
          {item}
        </li>
      ))}
    </ul>
  </div>
);

const FormInput: React.FC<{
  label: string;
  name: string;
  type?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}> = ({ label, name, type = 'text', value, onChange }) => (
  <div>
    <label htmlFor={name} className="block text-xs font-bold text-gray-500 uppercase mb-1">
      {label}
    </label>
    <input
      id={name}
      type={type}
      name={name}
      value={value}
      onChange={onChange}
      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-900 focus:border-transparent transition-all outline-none text-sm"
    />
  </div>
);
