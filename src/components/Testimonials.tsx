import { Star } from 'lucide-react'

const testimonials = [
  {
    name: "Ana Silveira",
    text: "O melhor estúdio de pilates da região! Os instrutores são extremamente atenciosos e as aulas são muito dinâmicas. Minha dor nas costas desapareceu em poucas semanas.",
    role: "Aluna há 2 anos"
  },
  {
    name: "Ricardo Mendes",
    text: "Ambiente impecável e equipamentos novos. O atendimento é personalizado de verdade, respeitando meus limites mas sempre me desafiando a evoluir.",
    role: "Aluno há 6 meses"
  },
  {
    name: "Juliana Costa",
    text: "Fiz pilates durante toda a minha gestação e foi a melhor escolha que fiz. Me senti segura e bem preparada para o parto. Recomendo muito!",
    role: "Aluna há 1 ano"
  }
]

const Testimonials = () => {
  return (
    <section id="depoimentos" className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-bold text-sage-900 mb-4">O que dizem nossos alunos</h2>
            <p className="text-lg text-sage-600">
              A satisfação dos nossos alunos é o que nos move a entregar o melhor atendimento todos os dias.
            </p>
          </div>
          <div className="bg-sage-50 p-6 rounded-2xl border border-sage-100 flex items-center gap-4">
            <div className="text-center">
              <span className="block text-3xl font-bold text-sage-900">4.9</span>
              <div className="flex text-yellow-500">
                <Star size={16} fill="currentColor" />
                <Star size={16} fill="currentColor" />
                <Star size={16} fill="currentColor" />
                <Star size={16} fill="currentColor" />
                <Star size={16} fill="currentColor" />
              </div>
            </div>
            <div className="text-sm text-sage-500 font-medium">
              Avaliação no Google<br />
              (151 avaliações)
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((item, index) => (
            <div key={index} className="bg-sage-50 p-8 rounded-2xl relative">
              <div className="flex text-yellow-500 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={18} fill="currentColor" />
                ))}
              </div>
              <p className="text-sage-700 italic mb-6 leading-relaxed">"{item.text}"</p>
              <div>
                <span className="block font-bold text-sage-900">{item.name}</span>
                <span className="text-sm text-sage-500">{item.role}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testimonials
