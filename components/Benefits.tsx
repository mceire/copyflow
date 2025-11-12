import { HiLightningBolt, HiCheckCircle, HiTrendingUp } from 'react-icons/hi';

export default function Benefits() {
  const benefits = [
    {
      icon: HiLightningBolt,
      title: 'Velocidad Incomparable',
      description:
        'Genera contenido de alta calidad en segundos. Lo que antes te tomaba horas, ahora lo haces en minutos con la potencia de nuestra IA.',
      color: 'from-primary-500 to-primary-600',
      bgColor: 'bg-primary-50',
    },
    {
      icon: HiCheckCircle,
      title: 'Calidad Profesional',
      description:
        'Contenido pulido y listo para publicar. Nuestra IA entiende el contexto, el tono y el estilo para entregar resultados perfectos cada vez.',
      color: 'from-accent-dark to-accent-light',
      bgColor: 'bg-accent-light/10',
    },
    {
      icon: HiTrendingUp,
      title: 'Máxima Eficiencia',
      description:
        'Optimiza tu flujo de trabajo y aumenta tu productividad. Dedica más tiempo a la estrategia y menos tiempo a escribir desde cero.',
      color: 'from-primary-600 to-accent-dark',
      bgColor: 'bg-primary-100/50',
    },
  ];

  return (
    <section id="beneficios" className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-gray-900 mb-4">
            ¿Por qué elegir{' '}
            <span className="bg-gradient-to-r from-primary-500 to-accent-light bg-clip-text text-transparent">
              CopyFlow AI
            </span>
            ?
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            La solución definitiva para escritores, marketers y creadores de contenido que buscan resultados excepcionales
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <div
                key={index}
                className="group relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100"
              >
                {/* Icon Container */}
                <div
                  className={`${benefit.bgColor} w-16 h-16 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}
                >
                  <Icon className={`w-8 h-8 bg-gradient-to-br ${benefit.color} text-transparent`} style={{
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    filter: 'drop-shadow(0 0 8px rgba(0,102,255,0.3))'
                  }} />
                </div>

                {/* Content */}
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  {benefit.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {benefit.description}
                </p>

                {/* Decorative gradient bar */}
                <div
                  className={`absolute bottom-0 left-0 h-1 w-0 group-hover:w-full transition-all duration-500 bg-gradient-to-r ${benefit.color} rounded-b-2xl`}
                ></div>
              </div>
            );
          })}
        </div>

        {/* Additional Features */}
        <div className="mt-16 bg-white rounded-2xl p-8 md:p-12 shadow-xl">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-primary-600 mb-2">50+</div>
              <div className="text-gray-600">Plantillas</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary-600 mb-2">15</div>
              <div className="text-gray-600">Idiomas</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary-600 mb-2">99.9%</div>
              <div className="text-gray-600">Uptime</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary-600 mb-2">∞</div>
              <div className="text-gray-600">Creatividad</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
