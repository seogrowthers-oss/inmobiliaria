import { Property, Development, Agent, Office } from '../types';

export const MOCK_PROPERTIES: Property[] = [
  {
    id: '1',
    title: 'Moderno Apartamento en Santa Genoveva',
    price: 250000,
    currency: 'USD',
    type: 'Apartment',
    operation: 'Sale',
    location: 'Santa Genoveva, Neuquén',
    address: 'Islas Malvinas 1500',
    coordinates: { lat: -38.9485, lng: -68.0512 },
    beds: 2,
    baths: 2,
    sqft: 85,
    totalSqft: 92,
    condition: 'Excelente',
    age: 'A estrenar',
    orientation: 'Noreste',
    disposition: 'Frente',
    expenses: 45000,
    professionalApto: true,
    floors: 1,
    imageUrl: 'https://picsum.photos/1200/800?random=1',
    images: [
      'https://picsum.photos/1200/800?random=1',
      'https://picsum.photos/1200/800?random=101',
      'https://picsum.photos/1200/800?random=102',
      'https://picsum.photos/1200/800?random=103',
      'https://picsum.photos/1200/800?random=104'
    ],
    description: 'Espectacular unidad con vista abierta al valle, amenities de lujo y ubicación privilegiada en el corazón de Santa Genoveva. La unidad cuenta con terminaciones de primera calidad, pisos de madera pre-finished, carpinterías de aluminio con DVH y calefacción por losa radiante individual.',
    features: ['Piscina', 'Gimnasio', 'Seguridad 24hs', 'Balcón Aterrazado'],
    environments: ['Living Comedor', 'Cocina Integrada', 'Dormitorio en Suite', 'Vestidor', 'Toilette', 'Balcón'],
    services: ['Agua Corriente', 'Gas Natural', 'Electricidad', 'Internet', 'Cable', 'Agua Caliente Central'],
    additionalInfo: ['Calefacción Individual', 'Piso Radiante', 'Luminoso', 'Ubicación Tranquila', 'Seguridad nocturna'],
    agent: {
      name: 'Camila Rodriguez',
      photo: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=200&h=200&auto=format&fit=crop',
      phone: '+54 299 123 4567',
      email: 'crodriguez@inmofuture.com'
    }
  },
  {
    id: '2',
    title: 'Casa Minimalista en Confluencia',
    price: 450000,
    currency: 'USD',
    type: 'House',
    operation: 'Sale',
    location: 'Confluencia, Neuquén',
    address: 'Paseo de la Costa 450',
    coordinates: { lat: -38.9610, lng: -68.0420 },
    beds: 4,
    baths: 3,
    sqft: 280,
    imageUrl: 'https://picsum.photos/800/600?random=2',
    images: [
      'https://picsum.photos/800/600?random=2',
      'https://picsum.photos/800/600?random=201',
      'https://picsum.photos/800/600?random=202',
      'https://picsum.photos/800/600?random=203'
    ],
    description: 'Diseño de autor, amplios ventanales, jardín parquizado con riego automático y piscina climatizada.',
    features: ['Jardín', 'Piscina', 'Cochera Doble', 'Parrilla'],
    agent: {
      name: 'Martin Perez',
      photo: 'https://picsum.photos/100/100?random=11',
      phone: '+54 299 876 5432'
    }
  },
  {
    id: '3',
    title: 'Oficina Luminosa Centro Neuquén',
    price: 1200,
    currency: 'USD',
    type: 'Condo',
    operation: 'Rent',
    location: 'Centro, Neuquén',
    address: 'Av. Argentina 200',
    coordinates: { lat: -38.9520, lng: -68.0590 },
    beds: 0,
    baths: 1,
    sqft: 45,
    imageUrl: 'https://picsum.photos/800/600?random=3',
    images: [
      'https://picsum.photos/800/600?random=3',
      'https://picsum.photos/800/600?random=301',
      'https://picsum.photos/800/600?random=302'
    ],
    description: 'Oficina lista para entrar, aire acondicionado central, piso técnico y excelente acceso a transporte.',
    features: ['Seguridad', 'Aire Acondicionado', 'Ascensor'],
    agent: {
      name: 'Sofia Martinez',
      photo: 'https://picsum.photos/100/100?random=12',
      phone: '+54 299 222 3333'
    }
  },
  {
    id: '4',
    title: 'Duplex Renovado en Belgrano',
    price: 320000,
    currency: 'USD',
    type: 'Apartment',
    operation: 'Sale',
    location: 'Belgrano, Neuquén',
    address: 'Santa Fe 800',
    coordinates: { lat: -38.9450, lng: -68.0650 },
    beds: 3,
    baths: 2,
    sqft: 120,
    imageUrl: 'https://picsum.photos/800/600?random=4',
    images: [
      'https://picsum.photos/800/600?random=4',
      'https://picsum.photos/800/600?random=401',
      'https://picsum.photos/800/600?random=402',
      'https://picsum.photos/800/600?random=403'
    ],
    description: 'Excelente duplex con terraza propia, muy luminoso y silencioso. Cocina integrada y lavadero independiente.',
    features: ['Terraza', 'Lavadero', 'Luminoso', 'Cerca de Centros Comerciales'],
    agent: {
      name: 'Lucas Gomez',
      photo: 'https://picsum.photos/100/100?random=13',
      phone: '+54 299 444 5555'
    }
  },
  {
    id: '5',
    title: 'Casona en Canal V',
    price: 550000,
    currency: 'USD',
    type: 'House',
    operation: 'Sale',
    location: 'Canal V, Neuquén',
    address: 'Tierra del Fuego 2200',
    coordinates: { lat: -38.9650, lng: -68.0850 },
    beds: 5,
    baths: 4,
    sqft: 350,
    imageUrl: 'https://picsum.photos/800/600?random=5',
    images: [
      'https://picsum.photos/800/600?random=5',
      'https://picsum.photos/800/600?random=501',
      'https://picsum.photos/800/600?random=502',
      'https://picsum.photos/800/600?random=503',
      'https://picsum.photos/800/600?random=504'
    ],
    description: 'Propiedad única en la zona Oeste. Amplios ambientes, patio parquizado y excelente mantenimiento.',
    features: ['Patio', 'Cochera Múltiple', 'Quincho', 'Sótano'],
    agent: {
      name: 'Elena Quintero',
      photo: 'https://picsum.photos/100/100?random=14',
      phone: '+54 299 666 7777'
    }
  },
  {
    id: '6',
    title: 'Monoambiente en Huiliches',
    price: 450000,
    currency: 'ARS',
    type: 'Apartment',
    operation: 'Rent',
    location: 'Huiliches, Neuquén',
    address: 'Chuflo 450',
    coordinates: { lat: -38.9550, lng: -68.0950 },
    beds: 1,
    baths: 1,
    sqft: 35,
    totalSqft: 38,
    condition: 'Bueno',
    age: 5,
    orientation: 'Oeste',
    disposition: 'Lateral',
    expenses: 25000,
    imageUrl: 'https://picsum.photos/1200/800?random=6',
    images: [
      'https://picsum.photos/1200/800?random=6',
      'https://picsum.photos/1200/800?random=601',
      'https://picsum.photos/1200/800?random=602'
    ],
    description: 'Excelente monoambiente en zona tranquila de Huiliches. Muy luminoso, ideal para profesionales o parejas jóvenes.',
    features: ['SUM', 'Bajas Expensas', 'Cerca de Parques'],
    environments: ['Ambiente Único', 'Cocina Kitchenette', 'Baño Completo'],
    services: ['Agua Corriente', 'Gas Natural', 'Electricidad', 'Internet', 'Cable'],
    additionalInfo: ['Aire Acondicionado', 'Luminoso'],
    requirements: [
      'Garantía propietaria o Seguro de caución',
      'Demostración de ingresos',
      'Ajuste semestral'
    ],
    agent: {
      name: 'Javier Lopez',
      photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&h=200&auto=format&fit=crop',
      phone: '+54 299 888 9999',
      email: 'jlopez@inmofuture.com'
    }
  },
  {
    id: '7',
    title: 'Casa Quinta con Parque en Plottier',
    price: 1500,
    currency: 'USD',
    type: 'House',
    operation: 'Rent',
    location: 'Plottier, Neuquén',
    address: 'Ruta 22 Km 1230',
    coordinates: { lat: -38.9600, lng: -68.2000 },
    beds: 3,
    baths: 2,
    sqft: 180,
    imageUrl: 'https://picsum.photos/1200/800?random=7',
    images: [
      'https://picsum.photos/1200/800?random=7',
      'https://picsum.photos/1200/800?random=701'
    ],
    description: 'Hermosa casa quinta ideal para el descanso. Amplio parque con frutales y piscina.',
    features: ['Piscina', 'Gran Parque', 'Parrilla'],
    agent: {
      name: 'Martin Perez',
      photo: 'https://picsum.photos/100/100?random=11',
      phone: '+54 299 876 5432'
    }
  },
  {
    id: '8',
    title: 'Residencia Moderna en Rincón de Emilio',
    price: 2200,
    currency: 'USD',
    type: 'House',
    operation: 'Rent',
    location: 'Rincón de Emilio, Neuquén',
    address: 'Oceano Atlántico 120',
    coordinates: { lat: -38.9300, lng: -68.0400 },
    beds: 4,
    baths: 3,
    sqft: 250,
    imageUrl: 'https://picsum.photos/1200/800?random=8',
    images: [
      'https://picsum.photos/1200/800?random=8',
      'https://picsum.photos/1200/800?random=801'
    ],
    description: 'Propiedad de categoría en barrio residencial exclusivo. Seguridad y tranquilidad.',
    features: ['Seguridad 24hs', 'Calefacción Central', 'Cochera Triple'],
    agent: {
      name: 'Camila Rodriguez',
      photo: 'https://picsum.photos/200/200?random=10',
      phone: '+54 299 123 4567'
    }
  }
];

export const MOCK_DEVELOPMENTS: Development[] = [
  {
    id: 'dev-1',
    title: 'Torres del Valle - Paseo de la Costa',
    priceFrom: 350000,
    currency: 'USD',
    location: 'Paseo de la Costa, Neuquén',
    coordinates: { lat: -38.9750, lng: -68.0550 },
    status: 'In Construction',
    deliveryDate: 'Diciembre 2025',
    unitsAvailable: 15,
    imageUrl: 'https://picsum.photos/800/600?random=20',
    images: ['https://picsum.photos/800/600?random=20'],
    description: 'El proyecto más ambicioso frente al río Limay.',
    features: ['Spa', 'Piscina Climatizada', 'Seguridad 24hs', 'Club House']
  },
  {
    id: 'dev-2',
    title: 'Parque Industrial Logístico',
    priceFrom: 180000,
    currency: 'USD',
    location: 'Parque Industrial, Neuquén',
    coordinates: { lat: -38.9100, lng: -68.0800 },
    status: 'Pre-sale',
    deliveryDate: 'Marzo 2026',
    unitsAvailable: 40,
    imageUrl: 'https://picsum.photos/800/600?random=30',
    images: ['https://picsum.photos/800/600?random=30'],
    description: 'Lotes industriales con infraestructura de primer nivel.',
    features: ['Seguridad', 'Fibra Óptica', 'Acceso para Camiones']
  },
  {
    id: 'dev-3',
    title: 'Edificio Link Santa Genoveva',
    priceFrom: 120000,
    currency: 'USD',
    location: 'Santa Genoveva, Neuquén',
    coordinates: { lat: -38.9485, lng: -68.0512 },
    status: 'Ready',
    deliveryDate: 'Entrega Inmediata',
    unitsAvailable: 5,
    imageUrl: 'https://picsum.photos/800/600?random=40',
    images: ['https://picsum.photos/800/600?random=40'],
    description: 'Unidades residenciales y profesionales en la mejor zona.',
    features: ['Rooftop', 'Coworking', 'Smart Building']
  }
];

export const MOCK_AGENTS: Agent[] = [
  {
    id: 'a1',
    name: 'Camila Rodriguez',
    role: 'Agente Senior',
    email: 'crodriguez@inmofuture.com',
    phone: '+54 299 123 4567',
    photo: 'https://picsum.photos/200/200?random=10',
    location: 'Neuquén Capital',
    listingsCount: 12
  },
  {
    id: 'a2',
    name: 'Martin Perez',
    role: 'Líder de Equipo',
    email: 'mperez@inmofuture.com',
    phone: '+54 299 876 5432',
    photo: 'https://picsum.photos/200/200?random=11',
    location: 'Confluencia, Neuquén',
    listingsCount: 24
  },
  {
    id: 'a3',
    name: 'Sofia Martinez',
    role: 'Agente Inmobiliario',
    email: 'smartinez@inmofuture.com',
    phone: '+54 299 222 3333',
    photo: 'https://picsum.photos/200/200?random=12',
    location: 'Centro, Neuquén',
    listingsCount: 8
  },
  {
    id: 'a4',
    name: 'Lucas Gomez',
    role: 'Especialista Residencial',
    email: 'lgomez@inmofuture.com',
    phone: '+54 299 444 5555',
    photo: 'https://picsum.photos/200/200?random=13',
    location: 'Belgrano, Neuquén',
    listingsCount: 15
  },
  {
    id: 'a5',
    name: 'Elena Quintero',
    role: 'Agente de Lujo',
    email: 'equintero@inmofuture.com',
    phone: '+54 299 666 7777',
    photo: 'https://picsum.photos/200/200?random=14',
    location: 'Santa Genoveva, Neuquén',
    listingsCount: 18
  },
  {
    id: 'a6',
    name: 'Javier Lopez',
    role: 'Agente Inmobiliario',
    email: 'jlopez@inmofuture.com',
    phone: '+54 299 888 9999',
    photo: 'https://picsum.photos/200/200?random=15',
    location: 'Oeste, Neuquén',
    listingsCount: 6
  }
];

export const MOCK_OFFICES: Office[] = [
  {
    id: 'off-1',
    name: 'InmoFuture Centro',
    address: 'Av. Argentina 350, Neuquén',
    phone: '+54 299 400 1000',
    email: 'centro@inmofuture.com',
    imageUrl: 'https://picsum.photos/600/400?random=50',
    location: 'Neuquén Capital'
  },
  {
    id: 'off-2',
    name: 'InmoFuture Santa Genoveva',
    address: 'Islas Malvinas 1200, Neuquén',
    phone: '+54 299 400 2000',
    email: 'stagenoveva@inmofuture.com',
    imageUrl: 'https://picsum.photos/600/400?random=51',
    location: 'Neuquén'
  }
];