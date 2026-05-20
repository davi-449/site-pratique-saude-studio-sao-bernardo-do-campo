import { MapPin, Phone, Instagram, Facebook, Mail } from 'lucide-react'
import { Button } from '@/components/ui/button'

const Contact = () => {
  return (
    <section id="contato" className="py-24 bg-sage-900 text-white">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Venha nos visitar</h2>
            <p className="text-sage-300 text-lg mb-10 leading-relaxed">
              Estamos localizados em uma área de fácil acesso em São Bernardo do Campo. Entre em contato para tirar suas dúvidas ou agendar uma visita experimental.
            </p>
            
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="bg-sage-800 p-3 rounded-xl text-sage-400">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-xl mb-1">Endereço</h4>
                  <p className="text-sage-400">Av. José Odorizzi, 2174 - P, São Bernardo do Campo - SP</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="bg-sage-800 p-3 rounded-xl text-sage-400">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-xl mb-1">Telefone / WhatsApp</h4>
                  <p className="text-sage-400">(11) 96324-0346</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-sage-800 p-3 rounded-xl text-sage-400">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-xl mb-1">E-mail</h4>
                  <p className="text-sage-400">contato@pratiquesaudestudio.com.br</p>
                </div>
              </div>
            </div>

            <div className="mt-12 flex gap-4">
              <a href="#" className="bg-sage-800 p-3 rounded-full text-sage-400 hover:text-white transition-colors">
                <Instagram size={24} />
              </a>
              <a href="#" className="bg-sage-800 p-3 rounded-full text-sage-400 hover:text-white transition-colors">
                <Facebook size={24} />
              </a>
            </div>
            
            <div className="mt-12">
              <Button size="lg" className="w-full sm:w-auto bg-sage-500 hover:bg-sage-600" asChild>
                <a href="https://wa.me/5511963240346" target="_blank" rel="noopener noreferrer">
                  Falar no WhatsApp
                </a>
              </Button>
            </div>
          </div>

          <div className="rounded-2xl overflow-hidden h-[400px] lg:h-auto border-4 border-sage-800 shadow-2xl">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3654.437146524314!2d-46.582386!3d-23.711601!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce415d8f786d73%3A0x7d6b8b0e8b8b8b8b!2sAv.%20Jos%C3%A9%20Odorizzi%2C%202174%20-%20Assun%C3%A7%C3%A3o%2C%20S%C3%A3o%20Bernardo%20do%20Campo%20-%20SP!5e0!3m2!1spt-BR!2sbr!4v1715000000000!5m2!1spt-BR!2sbr" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={true} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
