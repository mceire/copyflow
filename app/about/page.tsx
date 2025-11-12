import { HiSparkles, HiLightningBolt, HiHeart, HiUsers } from 'react-icons/hi';

export default function About() {
  const team = [
    {
      name: 'María González',
      role: 'CEO & Fundadora',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop',
    },
    {
      name: 'Carlos Rodríguez',
      role: 'CTO',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop',
    },
    {
      name: 'Ana Martínez',
      role: 'Head of AI',
      image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop',
    },
    {
      name: 'David López',
      role: 'Product Manager',
      image: 'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=400&h=400&fit=crop',
    },
  ];

  const values = [
    {
      icon: HiSparkles,
      title: 'Innovación',
      description: 'Constantemente empujamos los límites de lo posible con IA para ofrecer soluciones de vanguardia.',
    },
    {
      icon: HiLightningBolt,
      title: 'Rapidez',
      description: 'Entendemos que el tiempo es valioso. Por eso creamos herramientas que aceleran tu flujo de trabajo.',
    },
    {
      icon: HiHeart,
      title: 'Calidad',
      description: 'Nunca comprometemos la calidad. Cada palabra generada cumple los más altos estándares.',
    },
    {
      icon: HiUsers,
      title: 'Comunidad',
      description: 'Crecemos junto a nuestra comunidad, escuchando y evolucionando según sus necesidades.',
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="pt-24 pb-16 md:pt-32 md:pb-20 bg-gradient-to-br from-primary-50 via-white to-accent-light/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 mb-6">
              Sobre{' '}
              <span className="bg-gradient-to-r from-primary-500 to-accent-light bg-clip-text text-transparent">
                CopyFlow AI
              </span>
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Estamos revolucionando la forma en que las personas escriben y crean contenido a través del poder de la inteligencia artificial.
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Nuestra Historia
              </h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  CopyFlow AI nació en 2023 de una necesidad simple pero poderosa: ayudar a los profesionales a escribir mejor y más rápido sin sacrificar la calidad.
                </p>
                <p>
                  Nuestro equipo de expertos en IA y lingüística trabajó incansablemente para crear una plataforma que no solo genera texto, sino que entiende el contexto, el tono y la intención detrás de cada palabra.
                </p>
                <p>
                  Hoy, miles de escritores, marketers y creadores de contenido confían en CopyFlow AI para transformar sus ideas en contenido excepcional que resuena con su audiencia.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-video rounded-2xl bg-gradient-to-br from-primary-100 to-accent-light/20 shadow-2xl overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center p-8">
                    <div className="text-6xl font-bold text-primary-600 mb-2">2023</div>
                    <div className="text-xl text-gray-700">Año de fundación</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="w-16 h-16 bg-primary-100 rounded-xl flex items-center justify-center mb-6">
                <HiSparkles className="text-primary-600 text-3xl" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Nuestra Misión</h3>
              <p className="text-gray-600 leading-relaxed">
                Democratizar el acceso a herramientas de escritura de clase mundial mediante inteligencia artificial, permitiendo que cualquier persona pueda crear contenido profesional sin importar su nivel de experiencia.
              </p>
            </div>
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="w-16 h-16 bg-accent-light/20 rounded-xl flex items-center justify-center mb-6">
                <HiLightningBolt className="text-accent-dark text-3xl" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Nuestra Visión</h3>
              <p className="text-gray-600 leading-relaxed">
                Convertirnos en la plataforma líder global de asistencia de escritura con IA, redefiniendo cómo las personas crean, editan y optimizan contenido en todos los idiomas y formatos.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Nuestros Valores
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Los principios que guían cada decisión y cada línea de código
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <div
                  key={index}
                  className="bg-gradient-to-br from-primary-50 to-white rounded-xl p-6 shadow-md hover:shadow-xl transition-shadow"
                >
                  <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center mb-4 shadow-sm">
                    <Icon className="text-primary-600 text-2xl" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{value.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{value.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-primary-50/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Conoce a Nuestro Equipo
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Las mentes brillantes detrás de CopyFlow AI
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
              >
                <div className="aspect-square bg-gradient-to-br from-primary-100 to-accent-light/20 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gray-200 flex items-center justify-center">
                    <div className="w-32 h-32 bg-gradient-to-br from-primary-300 to-accent-light rounded-full"></div>
                  </div>
                </div>
                <div className="p-6 text-center">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{member.name}</h3>
                  <p className="text-primary-600 font-medium">{member.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-primary text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            ¿Listo para transformar tu escritura?
          </h2>
          <p className="text-xl mb-8 text-white/90">
            Únete a miles de profesionales que ya están creando contenido excepcional con CopyFlow AI
          </p>
          <a
            href="/#contacto"
            className="inline-block px-8 py-4 bg-white text-primary-600 rounded-full font-bold text-lg hover:shadow-2xl hover:scale-105 transition-all duration-300"
          >
            Comenzar Ahora
          </a>
        </div>
      </section>
    </div>
  );
}
