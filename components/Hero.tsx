import Image from 'next/image';
import Link from 'next/link';
import { HiSparkles, HiLightningBolt } from 'react-icons/hi';

export default function Hero() {
  return (
    <section className="relative pt-24 pb-16 md:pt-32 md:pb-24 bg-gradient-to-br from-primary-50 via-white to-accent-light/10 overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary-200/30 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent-light/20 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="text-center md:text-left">
            {/* Badge */}
            <div className="inline-flex items-center space-x-2 bg-white px-4 py-2 rounded-full shadow-md mb-6">
              <HiSparkles className="text-primary-500" />
              <span className="text-sm font-semibold text-gray-700">
                Potenciado por IA Avanzada
              </span>
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 mb-6 leading-tight">
              Escribe{' '}
              <span className="bg-gradient-to-r from-primary-500 to-accent-light bg-clip-text text-transparent">
                10x más rápido
              </span>{' '}
              con IA
            </h1>

            {/* Subheading */}
            <p className="text-lg md:text-xl text-gray-600 mb-8 leading-relaxed">
              Transforma tu escritura con inteligencia artificial. CopyFlow AI te ayuda a crear contenido de calidad profesional en segundos, no en horas.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <Link
                href="/#contacto"
                className="group px-8 py-4 bg-gradient-primary text-white rounded-full font-bold text-lg hover:shadow-2xl hover:scale-105 transition-all duration-300 flex items-center justify-center space-x-2"
              >
                <span>Comenzar Gratis</span>
                <HiLightningBolt className="group-hover:animate-pulse" />
              </Link>
              <Link
                href="/#beneficios"
                className="px-8 py-4 bg-white text-primary-600 rounded-full font-bold text-lg border-2 border-primary-500 hover:bg-primary-50 transition-all duration-300"
              >
                Ver Beneficios
              </Link>
            </div>

            {/* Stats */}
            <div className="mt-12 grid grid-cols-3 gap-6">
              <div className="text-center md:text-left">
                <div className="text-3xl font-bold text-primary-600">10x</div>
                <div className="text-sm text-gray-600">Más Rápido</div>
              </div>
              <div className="text-center md:text-left">
                <div className="text-3xl font-bold text-primary-600">95%</div>
                <div className="text-sm text-gray-600">Precisión</div>
              </div>
              <div className="text-center md:text-left">
                <div className="text-3xl font-bold text-primary-600">24/7</div>
                <div className="text-sm text-gray-600">Disponible</div>
              </div>
            </div>
          </div>

          {/* Right Content - Hero Image */}
          <div className="relative">
            <div className="relative w-full aspect-square rounded-2xl bg-gradient-to-br from-primary-100 to-accent-light/20 shadow-2xl overflow-hidden">
              {/* Placeholder for hero image - using a gradient with decorative elements */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative w-full h-full">
                  {/* Decorative elements simulating AI writing */}
                  <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-white/80 rounded-lg shadow-lg p-4 transform rotate-3 hover:rotate-0 transition-transform">
                    <div className="w-full h-2 bg-primary-200 rounded mb-2"></div>
                    <div className="w-3/4 h-2 bg-primary-100 rounded mb-2"></div>
                    <div className="w-5/6 h-2 bg-primary-200 rounded"></div>
                  </div>
                  <div className="absolute top-1/2 right-1/4 w-40 h-40 bg-white/90 rounded-lg shadow-lg p-4 transform -rotate-3 hover:rotate-0 transition-transform">
                    <div className="w-full h-2 bg-accent-light/40 rounded mb-2"></div>
                    <div className="w-4/5 h-2 bg-accent-light/30 rounded mb-2"></div>
                    <div className="w-full h-2 bg-accent-light/40 rounded mb-2"></div>
                    <div className="w-2/3 h-2 bg-accent-light/30 rounded"></div>
                  </div>
                  <div className="absolute bottom-1/4 left-1/3 w-36 h-36 bg-white/80 rounded-lg shadow-lg p-4 transform rotate-6 hover:rotate-0 transition-transform">
                    <div className="w-full h-2 bg-primary-300 rounded mb-2"></div>
                    <div className="w-5/6 h-2 bg-primary-200 rounded mb-2"></div>
                    <div className="w-4/5 h-2 bg-primary-300 rounded"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
