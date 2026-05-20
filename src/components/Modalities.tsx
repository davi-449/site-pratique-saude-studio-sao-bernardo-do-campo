import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle2 } from "lucide-react"

const modalities = [
  {
    title: "Pilates Clássico",
    description: "Foco no método original, trabalhando força, flexibilidade e controle corporal através de exercícios no solo.",
    benefits: ["Correção Postural", "Fortalecimento do Core", "Alívio de Dores"],
    image: "https://images.unsplash.com/photo-1518611012118-296072bb5604?auto=format&fit=crop&q=80&w=600"
  },
  {
    title: "Pilates com Aparelhos",
    description: "Utiliza o Cadillac, Reformer e Chair para oferecer resistência e assistência, permitindo uma evolução gradual.",
    benefits: ["Resistência Muscular", "Amplitude de Movimento", "Equilíbrio"],
    image: "https://images.unsplash.com/photo-1599447421416-3414500d18a5?auto=format&fit=crop&q=80&w=600"
  },
  {
    title: "Pilates para Gestantes",
    description: "Acompanhamento especializado para uma gestação saudável, preparando o corpo para o parto e pós-parto.",
    benefits: ["Fortalecimento Pélvico", "Redução de Inchaço", "Bem-estar Emocional"],
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&q=80&w=600"
  }
]

const Modalities = () => {
  return (
    <section id="modalidades" className="py-24 bg-sage-50">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-sage-900 mb-4">Nossas Modalidades</h2>
          <p className="text-lg text-sage-600">
            Oferecemos diferentes abordagens do pilates para que você encontre a que melhor se adapta aos seus objetivos e momento de vida.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {modalities.map((item, index) => (
            <Card key={index} className="overflow-hidden border-none shadow-lg hover:shadow-xl transition-shadow">
              <div className="h-48 overflow-hidden">
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                />
              </div>
              <CardHeader>
                <CardTitle className="text-sage-800">{item.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sage-600 mb-6">{item.description}</p>
                <ul className="space-y-3">
                  {item.benefits.map((benefit, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-sage-700 font-medium">
                      <CheckCircle2 className="text-sage-500" size={18} />
                      {benefit}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Modalities
