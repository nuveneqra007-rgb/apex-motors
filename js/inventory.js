export const DEALER_CONFIG = {
  name: 'Apex Motors',
  phoneDisplay: '+1 (809) 631-4386',
  phoneRaw: '18096314386',
  email: 'ventas@apexmotors.do',
  address: 'Av. Rómulo Betancourt #312, Bella Vista, Santo Domingo',
  usdToRdRate: 60,
  annualInterestRate: 0.105
};

export const INVENTORY = [
  {
    id: 'porsche-macan-gts-2022',
    brand: 'Porsche',
    name: 'Porsche Macan GTS',
    year: 2022,
    type: 'Jeepeta',
    condition: 'Seminuevo',
    transmission: 'PDK Automática',
    drivetrain: 'AWD Integral',
    fuel: 'Gasolina',
    mileage: '18,400 mi',
    engine: '2.9L V6 Biturbo · 434 hp',
    exteriorColor: 'Verde Python',
    priceUSD: 74500,
    featured: true,
    image: 'assets/vehicles/galleries/porsche-macan-gts-2022/1.jpg',
    gallery: [
      'assets/vehicles/galleries/porsche-macan-gts-2022/1.jpg',
      'assets/vehicles/galleries/porsche-macan-gts-2022/2.jpg',
      'assets/vehicles/galleries/porsche-macan-gts-2022/3.jpg',
      'assets/vehicles/galleries/porsche-macan-gts-2022/4.jpg',
      'assets/vehicles/porsche-macan-gts-cabin.jpg'
    ],
    summary: 'Unidad certificada en Verde Python de único dueño con paquete Sport Chrono, suspensión neumática deportiva y mantenimiento completo al día.',
    equipment: [
      'Paquete Sport Chrono + Escape deportivo',
      'Techo panorámico eléctrico',
      'Cámara 360° y sensores de parqueo',
      'Sonido BOSE Surround + Apple CarPlay',
      'Asientos deportivos en cuero y Alcántara',
      'Garantía 12 meses motor y transmisión'
    ]
  },
  {
    id: 'land-rover-defender-110-2022',
    brand: 'Land Rover',
    name: 'Land Rover Defender 110 SE',
    year: 2022,
    type: 'Jeepeta',
    condition: 'Seminuevo',
    transmission: 'Automática 8 vel.',
    drivetrain: 'AWD / 4x4',
    fuel: 'Diésel',
    mileage: '14,800 mi',
    engine: '3.0L I6 Turbo Diésel',
    exteriorColor: 'Negro Santorini',
    priceUSD: 82000,
    spotlight: true,
    image: 'assets/vehicles/galleries/land-rover-defender-110-2022/1.jpg',
    gallery: [
      'assets/vehicles/galleries/land-rover-defender-110-2022/1.jpg',
      'assets/vehicles/galleries/land-rover-defender-110-2022/2.jpg',
      'assets/vehicles/galleries/land-rover-defender-110-2022/3.jpg',
      'assets/vehicles/galleries/land-rover-defender-110-2022/4.jpg'
    ],
    summary: 'Único dueño en Negro Santorini con aros negros, historial limpio verificado y mantenimiento al día. Inspección de 120 puntos aprobada y 12 meses de garantía.',
    equipment: [
      'Sistema Terrain Response 2 + Suspensión neumática',
      'Cámara ClearSight 360° con vista de chasis',
      'Sonido Meridian Premium + Pivi Pro 11.4"',
      'Techo panorámico corredizo',
      'Paquete Black Exterior + Aros 20"',
      'Garantía 12 meses motor y transmisión'
    ]
  },
  {
    id: 'bmw-540i-msport-2021',
    brand: 'BMW',
    name: 'BMW 540i M Sport',
    year: 2021,
    type: 'Sedán',
    condition: 'Seminuevo',
    transmission: 'Steptronic 8 vel.',
    drivetrain: 'xDrive AWD',
    fuel: 'Gasolina',
    mileage: '22,100 mi',
    engine: '3.0L I6 TwinPower Turbo',
    exteriorColor: 'Blanco Alpino',
    priceUSD: 49800,
    image: 'assets/vehicles/galleries/bmw-540i-msport-2021/1.jpg',
    gallery: [
      'assets/vehicles/galleries/bmw-540i-msport-2021/1.jpg',
      'assets/vehicles/galleries/bmw-540i-msport-2021/2.jpg',
      'assets/vehicles/galleries/bmw-540i-msport-2021/3.jpg',
      'assets/vehicles/galleries/bmw-540i-msport-2021/4.jpg'
    ],
    summary: 'Sedán ejecutivo en Blanco Alpino con paquete aerodinámico M Sport, interior en cuero Nappa Mocha y pintura original impecable.',
    equipment: [
      'Paquete M Sport exterior e interior',
      'BMW Live Cockpit Professional + Head-Up Display',
      'Sistema de sonido Harman Kardon',
      'Asientos en cuero Nappa Mocha con memoria',
      'Asistente de parqueo automático',
      'Garantía 12 meses motor y transmisión'
    ]
  },
  {
    id: 'audi-etron-sportback-2021',
    brand: 'Audi',
    name: 'Audi e-tron Sportback',
    year: 2021,
    type: 'Jeepeta',
    condition: 'Seminuevo',
    transmission: 'Automática Directa',
    drivetrain: 'quattro AWD',
    fuel: 'Eléctrico',
    mileage: '19,200 mi',
    engine: 'Dual Motor Eléctrico · 402 hp',
    exteriorColor: 'Rojo Catalunya',
    priceUSD: 58200,
    image: 'assets/vehicles/galleries/audi-etron-sportback-2021/2.jpg',
    gallery: [
      'assets/vehicles/galleries/audi-etron-sportback-2021/2.jpg',
      'assets/vehicles/galleries/audi-etron-sportback-2021/1.jpg',
      'assets/vehicles/galleries/audi-etron-sportback-2021/3.jpg'
    ],
    summary: '100% eléctrico en Rojo Catalunya con tracción quattro, cargador doméstico incluido y autonomía real superior a 350 km por carga.',
    equipment: [
      'Tracción eléctrica quattro AWD',
      'Audi Virtual Cockpit Plus + Doble pantalla táctil',
      'Cargador nivel 2 incluido',
      'Faros Matrix LED inteligentes',
      'Suspensión neumática adaptativa',
      'Garantía de batería verificada'
    ]
  },
  {
    id: 'mercedes-e450-coupe-2021',
    brand: 'Mercedes-Benz',
    name: 'Mercedes-Benz E450 Coupe',
    year: 2021,
    type: 'Coupé',
    condition: 'Seminuevo',
    transmission: '9G-TRONIC',
    drivetrain: '4MATIC AWD',
    fuel: 'Gasolina',
    mileage: '16,500 mi',
    engine: '3.0L I6 EQ Boost · 362 hp',
    exteriorColor: 'Rojo Jacinto Metálico',
    priceUSD: 55400,
    image: 'assets/vehicles/galleries/mercedes-e450-coupe-2021/1.jpg',
    gallery: [
      'assets/vehicles/galleries/mercedes-e450-coupe-2021/1.jpg',
      'assets/vehicles/galleries/mercedes-e450-coupe-2021/2.jpg',
      'assets/vehicles/galleries/mercedes-e450-coupe-2021/3.jpg',
      'assets/vehicles/galleries/mercedes-e450-coupe-2021/4.jpg'
    ],
    summary: 'Elegancia sin pilar B en Rojo Jacinto Metálico con interior en cuero claro, iluminación ambiental de 64 colores y doble pantalla panorámica.',
    equipment: [
      'Tracción integral 4MATIC',
      'Sonido Burmester Surround',
      'Techo panorámico de cristal',
      'Iluminación ambiental 64 colores',
      'Paquete AMG Line exterior',
      'Garantía 12 meses motor y transmisión'
    ]
  },
  {
    id: 'mercedes-amg-gt-2023',
    brand: 'Mercedes-Benz',
    name: 'Mercedes-AMG GT Coupe',
    year: 2023,
    type: 'Coupé',
    condition: 'Nuevo',
    transmission: 'AMG SPEEDSHIFT 9G',
    drivetrain: '4MATIC+ AWD',
    fuel: 'Gasolina',
    mileage: '1,200 mi',
    engine: '4.0L V8 Biturbo · 577 hp',
    exteriorColor: 'Verde Magno AMG',
    priceUSD: 128000,
    image: 'assets/vehicles/galleries/mercedes-amg-gt-2023/1.jpg',
    gallery: [
      'assets/vehicles/galleries/mercedes-amg-gt-2023/1.jpg',
      'assets/vehicles/galleries/mercedes-amg-gt-2023/2.jpg',
      'assets/vehicles/galleries/mercedes-amg-gt-2023/3.jpg',
      'assets/vehicles/galleries/mercedes-amg-gt-2023/4.jpg'
    ],
    summary: 'Unidad de colección en Verde Magno AMG con entrega inmediata en Santo Domingo, paquete aerodinámico de fibra de carbono y frenos de alto rendimiento.',
    equipment: [
      'Motor V8 Biturbo ensamblado a mano (AMG)',
      'Escape AMG Performance seleccionable',
      'Frenos cerámicos de alto rendimiento',
      'Asientos AMG Performance en cuero Nappa',
      'Cámara 360° + sensores perimetrales',
      'Garantía de fábrica vigente'
    ]
  },
  {
    id: 'volvo-xc40-recharge-2022',
    brand: 'Volvo',
    name: 'Volvo XC40 Recharge',
    year: 2022,
    type: 'Jeepeta',
    condition: 'Seminuevo',
    transmission: 'Automática Directa',
    drivetrain: 'AWD Twin Motor',
    fuel: 'Eléctrico',
    mileage: '11,200 mi',
    engine: 'Twin Motor Eléctrico · 402 hp',
    exteriorColor: 'Plata Dawn',
    priceUSD: 43900,
    image: 'assets/vehicles/galleries/volvo-xc40-recharge-2022/2.jpg',
    gallery: [
      'assets/vehicles/galleries/volvo-xc40-recharge-2022/2.jpg',
      'assets/vehicles/galleries/volvo-xc40-recharge-2022/1.jpg',
      'assets/vehicles/galleries/volvo-xc40-recharge-2022/3.jpg',
      'assets/vehicles/galleries/volvo-xc40-recharge-2022/4.jpg'
    ],
    summary: 'SUV compacta 100% eléctrica en Plata Dawn con sistema Google integrado, seguridad Pilot Assist y estado impecable.',
    equipment: [
      'Tracción AWD Twin Motor (0–100 en 4.9 s)',
      'Sistema Google Maps & Assistant nativo',
      'Paquete de seguridad Pilot Assist + Punto ciego',
      'Techo panorámico laminado',
      'Cargador rápido incluido',
      'Garantía 12 meses + batería verificada'
    ]
  },
  {
    id: 'lexus-rx350-fsport-2023',
    brand: 'Lexus',
    name: 'Lexus RX 350 F Sport',
    year: 2023,
    type: 'Jeepeta',
    condition: 'Nuevo',
    transmission: 'Automática 8 vel.',
    drivetrain: 'AWD',
    fuel: 'Gasolina',
    mileage: '3,400 mi',
    engine: '2.4L Turbo · 275 hp',
    exteriorColor: 'Blanco Perla',
    priceUSD: 68500,
    image: 'assets/vehicles/galleries/lexus-rx350-fsport-2023/3.jpg',
    gallery: [
      'assets/vehicles/galleries/lexus-rx350-fsport-2023/3.jpg',
      'assets/vehicles/galleries/lexus-rx350-fsport-2023/1.jpg',
      'assets/vehicles/galleries/lexus-rx350-fsport-2023/2.jpg',
      'assets/vehicles/galleries/lexus-rx350-fsport-2023/4.jpg'
    ],
    summary: 'Nueva generación RX en Blanco Perla con máxima confiabilidad mecánica, cabina silenciosa y pantalla táctil de 14 pulgadas.',
    equipment: [
      'Suspensión adaptativa de nueva generación',
      'Pantalla táctil de 14" + Apple CarPlay inalámbrico',
      'Lexus Safety System+ 3.0',
      'Asientos delanteros ventilados y calefactables',
      'Compuerta trasera eléctrica manos libres',
      'Garantía 12 meses motor y transmisión'
    ]
  },
  {
    id: 'toyota-tacoma-trd-2023',
    brand: 'Toyota',
    name: 'Toyota Tacoma TRD Pro',
    year: 2023,
    type: 'Camioneta',
    condition: 'Seminuevo',
    transmission: 'Automática 8 vel.',
    drivetrain: '4x4',
    fuel: 'Gasolina',
    mileage: '9,800 mi',
    engine: '2.4L i-FORCE Turbo · 278 hp',
    exteriorColor: 'Naranja Solar Octane',
    priceUSD: 52900,
    image: 'assets/vehicles/galleries/toyota-tacoma-trd-2023/1.jpg',
    gallery: [
      'assets/vehicles/galleries/toyota-tacoma-trd-2023/1.jpg',
      'assets/vehicles/galleries/toyota-tacoma-trd-2023/2.jpg',
      'assets/vehicles/galleries/toyota-tacoma-trd-2023/3.jpg',
      'assets/vehicles/galleries/toyota-tacoma-trd-2023/4.jpg'
    ],
    summary: 'Versión TRD en Naranja Solar Octane con suspensión off-road de fábrica, tracción 4x4 y el mejor valor de reventa del segmento.',
    equipment: [
      'Suspensión TRD Off-Road de fábrica',
      'Tracción 4x4 con bloqueo diferencial trasero',
      'Cámara Multi-Terrain Monitor',
      'Pantalla multimedia + Apple CarPlay inalámbrico',
      'Interior deportivo de alta resistencia',
      'Garantía 12 meses motor y transmisión'
    ]
  }
];

export function formatUSD(amount) {
  return '$' + Math.round(amount).toLocaleString('en-US') + ' USD';
}

export function formatRD(amount) {
  return 'RD$' + Math.round(amount).toLocaleString('en-US');
}

export function calculateFinancing(priceUSD, { currency = 'RD', downPct = 0.20, months = 60 } = {}) {
  const base = currency === 'RD' ? priceUSD * DEALER_CONFIG.usdToRdRate : priceUSD;
  const downPayment = Math.round(base * downPct);
  const principal = base - downPayment;
  const r = DEALER_CONFIG.annualInterestRate / 12;
  const monthly = Math.round((principal * (r * Math.pow(1 + r, months))) / (Math.pow(1 + r, months) - 1));
  return { base, downPayment, principal, monthly, currency, downPct, months };
}

export function buildWhatsAppUrl(message) {
  return `https://wa.me/${DEALER_CONFIG.phoneRaw}?text=${encodeURIComponent(message)}`;
}

const FAV_KEY = 'apex_motors_favorites_v1';

export function getFavorites() {
  try {
    const raw = localStorage.getItem(FAV_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return new Set(Array.isArray(parsed) ? parsed : []);
  } catch {
    return new Set();
  }
}

export function toggleFavorite(id) {
  const favs = getFavorites();
  if (favs.has(id)) favs.delete(id);
  else favs.add(id);
  try {
    localStorage.setItem(FAV_KEY, JSON.stringify([...favs]));
  } catch {
    // Ignore storage quota errors in restricted browsing modes
  }
  return favs;
}
