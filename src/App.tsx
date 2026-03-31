/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  TrendingUp, 
  Users, 
  Target, 
  Award, 
  Globe, 
  Briefcase, 
  Rocket, 
  Heart, 
  ChevronRight, 
  ExternalLink,
  Instagram,
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Linkedin,
  Mail
} from 'lucide-react';

// Color Palette from User Image
const colors = {
  bg: '#F7F7F7',
  primary: '#2F3757', // Dark Blue/Navy
  accent1: '#F1A932', // Yellow/Orange
  accent2: '#B51521', // Red
  accent3: '#008D3F', // Green
  accent4: '#700C67', // Purple
  accent5: '#E04E1A', // Orange
  accent6: '#0096DA', // Light Blue
};

const stats = {
  meta: 20,
  logro: 19,
  cumplimiento: 95,
};

const cases = [
  {
    id: 'emprendedores',
    category: 'Emprendedores',
    description: 'Negocios con menos de 5 años, ventas < 10M o equipo < 2 personas.',
    company: 'Lolo Swin',
    founder: 'Jennifer Muñoz',
    product: 'Trajes de baño',
    segment: 'B2C',
    link: 'https://www.instagram.com/lolo_swin/',
    image: 'lolo.png',
    fallback: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=800',
    results: [
      { label: 'Ventas', value: '+10%' },
      { label: 'Clientes', value: '+9%' },
      { label: 'Costos', value: '-3%' },
    ],
    period: 'Junio 2025 - Enero 2026',
    programs: ['Diseño de marca y empaque UIS', 'Zasca Moda'],
    color: colors.accent1,
    icon: <Briefcase className="w-6 h-6" />,
  },
  {
    id: 'startups',
    category: 'Startups / Scaleup',
    description: 'Innovación tecnológica, potencial de escalabilidad 10X+, < 3 años.',
    company: 'Data Master Technology',
    founder: 'Aldair Amador',
    product: 'Casa desarrolladora de software',
    segment: 'B2C/B2B',
    link: 'https://www.datamastertechnology.com/',
    image: 'Aldair.png',
    objectPosition: 'center right',
    fallback: 'https://picsum.photos/seed/tech-developer/800/1000',
    results: [
      { label: 'Ventas', value: '+10%' },
    ],
    period: 'Octubre 2025 - Marzo 2026',
    extra: ['Huerto de Zazu', 'Catalogo24horas', 'Analítica de datos & BI'],
    programs: ['Seed Lab', 'Aldea (Innpulsa Colombia)'],
    color: colors.accent6,
    icon: <Rocket className="w-6 h-6" />,
  },
  {
    id: 'social',
    category: 'Emprendedor Social',
    description: 'Modelo de negocio dirigido a generar impacto social, ambiental o cultural.',
    company: 'María Lacitos',
    founder: 'Nidia Espitia',
    product: 'Muñecos de apoyo',
    segment: 'B2C',
    link: 'https://www.instagram.com/marialacitosespitia/',
    image: 'maria.png',
    fallback: 'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?auto=format&fit=crop&q=80&w=800',
    results: [
      { label: 'Crecimiento Ventas', value: '3x' },
      { label: 'Eventos', value: '> 25' },
    ],
    period: '2025 vs 2024',
    extra: ['Certificado Negocios Verdes (CDMB)'],
    programs: ['Zasca Moda', 'Mundo Verde', 'ATI externa Marca'],
    color: colors.accent3,
    icon: <Heart className="w-6 h-6" />,
  },
  {
    id: 'mipyme',
    category: 'Mipyme',
    description: 'Más de 5 años, ventas > 10M mensuales y equipo > 2 personas.',
    company: 'Q3 Digitales',
    founder: 'Danna Ramirez',
    product: 'Publicidad impresa y marketing digital',
    segment: 'B2C/B2B',
    link: 'https://q3digitales.com/',
    image: 'q3.jpg',
    fallback: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=800',
    results: [
      { label: 'Empleos retenidos', value: '7 personas' },
      { label: 'Exportación EEUU', value: '20% ingresos' },
    ],
    period: '2025',
    programs: ['ATI CDE externa (Área laboral)'],
    color: colors.accent2,
    icon: <Globe className="w-6 h-6" />,
  },
];

const galleryImages = [
  { id: 1, src: '/visita1.jpeg', title: 'Visita técnica a empresa Rizos Bucaramanga', category: 'Fortalecimiento' },
  { id: 2, src: '/visita2.jpeg', title: 'Visita técnica a empresa Agrointec', category: 'Seguimiento' },
  { id: 3, src: '/visita3.jpeg', title: 'Visita técnica a empresa Senda', category: 'Asesoría' },
  { id: 4, src: '/visita4.jpeg', title: 'Visita técnica empresa Trompitas', category: 'Diagnóstico' },
  { id: 5, src: '/visita5.jpeg', title: 'Visita empresa Colchones Dulces Sueños', category: 'Capacitación' },
  { id: 6, src: '/visita6.jpeg', title: 'Visita técnica empresa Que Buñuelo!', category: 'Vinculación' },
  { id: 7, src: '/visita7.jpeg', title: 'Visita técnica a empresa Rehutil', category: 'Acompañamiento' },
  { id: 8, src: '/visita8.jpeg', title: 'Visita a empresa ska vi accesorios y joyeria', category: 'Evaluación' },
];

export default function App() {
  const [selectedCase, setSelectedCase] = useState(null);

  return (
    <div className="min-h-screen font-sans text-[#2F3757]" style={{ backgroundColor: colors.bg }}>
      {/* Navigation / Header */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-16 h-16 overflow-hidden flex items-center justify-center">
              <img src="logocde.png" alt="CDE Logo" className="w-full h-full object-contain" />
            </div>
            <span className="font-bold tracking-tight text-lg hidden sm:block">Centro de Desarrollo Empresarial</span>
          </div>
          <div className="text-sm font-medium text-gray-500">
            Trimestre I - 2026
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-40 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="grid lg:grid-cols-2 gap-12 items-center"
          >
            <div>
              <h2 className="text-sm font-bold uppercase tracking-widest mb-4" style={{ color: colors.accent5 }}>
                Trimestre I - 2026
              </h2>
              <h1 className="text-5xl md:text-7xl font-black leading-tight mb-6">
                Presentación de <br />
                <span style={{ color: colors.primary }}>Resultados de Gestión</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8 max-w-lg">
                A continuación se presentan los casos destacados identificados durante el proceso de seguimiento a las empresas fortalecidas en 2025. Se seleccionaron un caso en cada categoría empresarial: emprendedores, startups, emprendedor social y mipyme.
              </p>
              <div className="flex items-center gap-6 group">
                <div className="w-28 h-28 rounded-3xl bg-gray-200 overflow-hidden border-4 border-white shadow-2xl transform group-hover:scale-105 transition-transform duration-500">
                  <img 
                    src="daniel.jpeg" 
                    alt="Daniel Villamizar" 
                    className="w-full h-full object-cover transition-all duration-700"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=400';
                    }}
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div>
                  <p className="text-xl font-black">Daniel Villamizar</p>
                  <p className="text-gray-500 font-medium">Asesor Junior de Fortalecimiento</p>
                </div>
              </div>
            </div>

            {/* Key Metrics Card */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="bg-white p-8 rounded-3xl shadow-2xl shadow-blue-900/5 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 rounded-bl-full -mr-10 -mt-10 z-0" />
              
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-8">
                  <h3 className="text-xl font-bold">Cumplimiento de Metas</h3>
                  <Target className="w-6 h-6 text-gray-400" />
                </div>

                <div className="flex items-end gap-2 mb-2">
                  <span className="text-6xl font-black" style={{ color: colors.primary }}>{stats.cumplimiento}%</span>
                  <span className="text-gray-400 font-medium mb-2">de cumplimiento</span>
                </div>

                <div className="w-full bg-gray-100 h-4 rounded-full mb-8 overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${stats.cumplimiento}%` }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    className="h-full rounded-full"
                    style={{ backgroundColor: colors.accent3 }}
                  />
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div className="p-4 rounded-2xl bg-gray-50">
                    <p className="text-sm text-gray-500 mb-1">Meta Trimestral</p>
                    <p className="text-2xl font-bold">{stats.meta} <span className="text-sm font-normal text-gray-400">empresas</span></p>
                  </div>
                  <div className="p-4 rounded-2xl bg-gray-50">
                    <p className="text-sm text-gray-500 mb-1">Logro Alcanzado</p>
                    <p className="text-2xl font-bold" style={{ color: colors.accent3 }}>{stats.logro} <span className="text-sm font-normal text-gray-400">empresas</span></p>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Featured Cases Section */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <h2 className="text-4xl font-black mb-4">Casos Destacados</h2>
              <p className="text-gray-500 max-w-md">Seleccion de empresas que han demostrado con unos resultados importantes su compromiso claro en su camino de fortalecimiento empresarial.</p>
            </div>
            <div className="flex gap-2">
              {/* Filter indicators or just a visual element */}
              <div className="h-1 w-12 rounded-full" style={{ backgroundColor: colors.accent1 }} />
              <div className="h-1 w-12 rounded-full" style={{ backgroundColor: colors.accent6 }} />
              <div className="h-1 w-12 rounded-full" style={{ backgroundColor: colors.accent3 }} />
              <div className="h-1 w-12 rounded-full" style={{ backgroundColor: colors.accent2 }} />
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {cases.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ y: -10 }}
                onClick={() => setSelectedCase(item)}
                className="group cursor-pointer bg-[#F7F7F7] rounded-3xl p-6 border border-transparent hover:border-gray-200 transition-all"
              >
                <div 
                  className="w-12 h-12 rounded-2xl flex items-center justify-center text-white mb-6 shadow-lg"
                  style={{ backgroundColor: item.color }}
                >
                  {item.icon}
                </div>
                <h3 className="text-xs font-bold uppercase tracking-widest mb-2 opacity-60">{item.category}</h3>
                <h4 className="text-2xl font-black mb-4 group-hover:text-blue-600 transition-colors">{item.company}</h4>
                <p className="text-sm text-gray-500 line-clamp-2 mb-6">{item.description}</p>
                
                <div className="flex items-center text-sm font-bold gap-2">
                  Ver detalles <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Modal / Detail View */}
      <AnimatePresence>
        {selectedCase && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
          >
            <div 
              className="absolute inset-0 bg-black/60 backdrop-blur-sm" 
              onClick={() => setSelectedCase(null)}
            />
            
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="relative bg-white w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-[2.5rem] shadow-2xl"
            >
              <button 
                onClick={() => setSelectedCase(null)}
                className="absolute top-6 right-6 w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors z-10"
              >
                ✕
              </button>

              <div className="grid md:grid-cols-2">
                {/* Image Side */}
                <div className="bg-gray-100 min-h-[300px] flex items-center justify-center relative overflow-hidden">
                  <img 
                    src={selectedCase.image} 
                    alt={selectedCase.company} 
                    className="absolute inset-0 w-full h-full object-cover"
                    style={{ objectPosition: selectedCase.objectPosition || 'center' }}
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = selectedCase.fallback;
                    }}
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-black/20" />
                  <div className="absolute bottom-6 left-6 z-10">
                    <div className="w-12 h-12 rounded-2xl bg-white/90 backdrop-blur-md shadow-xl flex items-center justify-center">
                      {selectedCase.icon}
                    </div>
                  </div>
                </div>

                {/* Content Side */}
                <div className="p-8 sm:p-12">
                  <div className="flex items-center gap-2 mb-4">
                    <span className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider text-white" style={{ backgroundColor: selectedCase.color }}>
                      {selectedCase.category}
                    </span>
                  </div>
                  
                  <h2 className="text-4xl font-black mb-2">{selectedCase.company}</h2>
                  <p className="text-lg font-medium text-gray-500 mb-8">Fundadora: {selectedCase.founder}</p>

                  <div className="space-y-8">
                    {/* Results Grid */}
                    <div>
                      <h3 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-4 flex items-center gap-2">
                        <BarChart3 className="w-4 h-4" /> Resultados Destacados
                      </h3>
                      <div className="grid grid-cols-2 gap-4">
                        {selectedCase.results?.map((res, i) => (
                          <div key={i} className="p-4 rounded-2xl bg-gray-50 border border-gray-100">
                            <p className="text-2xl font-black" style={{ color: selectedCase.color }}>{res.value}</p>
                            <p className="text-xs font-bold text-gray-500 uppercase">{res.label}</p>
                          </div>
                        ))}
                      </div>
                      <p className="text-[10px] text-gray-400 mt-3 italic">Periodo: {selectedCase.period}</p>
                    </div>

                    {/* Details List */}
                    <div className="grid grid-cols-2 gap-8">
                      <div>
                        <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-3">Producto / Servicio</h3>
                        <p className="text-sm font-bold">{selectedCase.product}</p>
                      </div>
                      <div>
                        <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-3">Segmento</h3>
                        <p className="text-sm font-bold">{selectedCase.segment}</p>
                      </div>
                    </div>

                    {/* Extra Info */}
                    {selectedCase.extra && (
                      <div>
                        <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-3">Líneas de Negocio / Logros</h3>
                        <div className="flex flex-wrap gap-2">
                          {selectedCase.extra.map((ex, i) => (
                            <span key={i} className="px-3 py-1 bg-gray-100 rounded-lg text-xs font-medium">{ex}</span>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Programs */}
                    <div>
                      <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-3">Programas Ruta F / Oferta</h3>
                      <div className="flex flex-wrap gap-2">
                        {selectedCase.programs?.map((prog, i) => (
                          <div key={i} className="flex items-center gap-1.5 px-3 py-1 bg-blue-50 text-blue-700 rounded-lg text-xs font-bold">
                            <CheckCircle2 className="w-3 h-3" /> {prog}
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Action */}
                    <a 
                      href={selectedCase.link} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 w-full py-4 rounded-2xl text-white font-bold transition-transform active:scale-95 shadow-lg"
                      style={{ backgroundColor: selectedCase.color }}
                    >
                      {selectedCase.link.includes('instagram') ? <Instagram className="w-5 h-5" /> : <Globe className="w-5 h-5" />}
                      Visitar Sitio Web
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Power BI Section */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16">
            <h2 className="text-4xl font-black mb-4">Indicadores de Gestión</h2>
            <p className="text-gray-500 max-w-md">
              Visualización interactiva de los resultados y el impacto generado por el Centro de Desarrollo Empresarial.
            </p>
          </div>

          <div className="w-full aspect-video rounded-3xl overflow-hidden shadow-2xl border border-gray-100 bg-gray-50">
            <iframe 
              title="Reporte Power BI" 
              width="100%" 
              height="100%" 
              src="https://app.powerbi.com/view?r=eyJrIjoiZDI0NTc2MGYtNWIzMi00MDE1LTgyMDQtMTVlZDkwNDMwZWE2IiwidCI6IjQ3MWE0YmM3LTg3ODgtNGI0OC04MDYyLTc4NWFmNjJjMDM3MiIsImMiOjR9" 
              frameBorder="0" 
              allowFullScreen={true}
            ></iframe>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-24 px-6 bg-gray-50/50">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16">
            <h2 className="text-4xl font-black mb-4">Galería de Visitas</h2>
            <p className="text-gray-500 max-w-md">
              Algunas visitas a empresas efectuadas durante el trimestre.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {galleryImages.map((image, index) => (
              <motion.div
                key={image.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group relative aspect-[4/3] overflow-hidden rounded-3xl bg-gray-200 shadow-lg"
              >
                <img
                  src={image.src}
                  alt={image.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = `https://picsum.photos/seed/visit${image.id}/800/600`;
                  }}
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
                  <p className="text-white/60 text-xs font-bold uppercase tracking-widest mb-1">{image.category}</p>
                  <h3 className="text-white text-xl font-bold">{image.title}</h3>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 px-6 border-t border-gray-200">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="text-center md:text-left">
            <div className="flex items-center gap-3 mb-6 justify-center md:justify-start">
              <div className="w-24 h-24 overflow-hidden flex items-center justify-center">
                <img src="logocde.png" alt="CDE Logo" className="w-full h-full object-contain" />
              </div>
              <div className="leading-tight">
                <p className="font-black text-xl">CDE</p>
                <p className="text-xs font-bold uppercase tracking-widest text-gray-400">Centro de Desarrollo Empresarial</p>
              </div>
            </div>
            <p className="text-gray-500 max-w-xs">Somos una red de espacios de acompañamiento y consultoría empresarial sin costo, diseñada para potenciar los resultados de las empresas santandereanas.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-12">
            <div>
              <h4 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-4">Contacto</h4>
              <ul className="space-y-2 text-sm font-bold">
                <li>Daniel Villamizar</li>
                <li className="text-gray-500 font-medium">Asesor Junior</li>
                <li className="flex items-center gap-2 text-gray-500 font-medium">
                  <Mail className="w-4 h-4" />
                  <a href="mailto:asesorfortalecimiento3@camaradirecta.com" className="hover:text-blue-600 transition-colors">
                    asesorfortalecimiento3@camaradirecta.com
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-4">Redes</h4>
              <div className="flex gap-4">
                <a 
                  href="https://www.instagram.com/ccbucaramanga/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors cursor-pointer"
                >
                  <Instagram className="w-5 h-5" />
                </a>
                <a 
                  href="https://www.linkedin.com/in/daniel-villamizar-consultorempresarial/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors cursor-pointer"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
                <a 
                  href="https://cdesantander.com/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors cursor-pointer"
                >
                  <Globe className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-gray-100 text-center text-[10px] font-bold uppercase tracking-widest text-gray-300">
          © 2026 CDE - Todos los derechos reservados
        </div>
      </footer>
    </div>
  );
}
