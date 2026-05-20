import { Button } from '@/components/ui/button'

const Hero = () => {
  return (
    <section className="relative h-screen min-h-[600px] flex items-center pt-20 overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1599499802154-a01b6348e35c?auto=format&fit=crop&q=80&w=2000')`,
          backgroundPosition: 'center',
          backgroundSize: 'cover'
        }}
      >
        <div className="absolute inset-0 bg-black/40" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6">
            Equilíbrio e Bem-estar no <span className="text-sage-300">Coração de SBC</span>
          </h1>
          <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-2xl leading-relaxed">
            Transforme sua saúde através do movimento consciente. No Pratique Saúde Studio, focamos na sua qualidade de vida com pilates personalizado.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button size="lg" className="bg-sage-500 hover:bg-sage-600 text-white shadow-xl shadow-sage-900/20" asChild>
              <a href="https://wa.me/5511963240346" target="_blank" rel="noopener noreferrer">
                Agende uma Aula Experimental
              </a>
            </Button>
            <Button size="lg" variant="outline" className="bg-white/10 backdrop-blur-sm border-white text-white hover:bg-white/20" asChild>
              <a href="#modalidades">Conheça Nossas Aulas</a>
            </Button>
          </div>
        </div>
      </div>
      
      {/* Decorative element */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent" />
    </section>
  )
}

export default Hero
