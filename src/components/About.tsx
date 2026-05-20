const About = () => {
  return (
    <section id="sobre" className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1518611012118-296072bb5604?auto=format&fit=crop&q=80&w=1000" 
              alt="Pratique Saúde Studio" 
              className="rounded-2xl shadow-2xl relative z-10"
            />
            <div className="absolute -bottom-6 -right-6 w-64 h-64 bg-sage-100 rounded-full -z-0" />
          </div>
          
          <div>
            <span className="text-sage-600 font-bold uppercase tracking-wider text-sm">Sobre Nós</span>
            <h2 className="text-3xl md:text-4xl font-bold text-sage-900 mt-2 mb-6 leading-tight">
              Mais que um estúdio, um espaço para a sua <span className="text-sage-600 underline decoration-sage-200">evolução pessoal</span>.
            </h2>
            <p className="text-lg text-sage-600 mb-6 leading-relaxed">
              No Pratique Saúde Studio, acreditamos que o corpo e a mente devem caminhar em harmonia. Nossa filosofia é baseada no método Joseph Pilates, adaptado para as necessidades individuais de cada aluno.
            </p>
            <p className="text-lg text-sage-600 mb-8 leading-relaxed">
              Contamos com uma equipe de instrutores altamente qualificados e equipamentos de última geração em um ambiente acolhedor no bairro Assunção, em São Bernardo do Campo.
            </p>
            
            <div className="grid grid-cols-2 gap-8">
              <div>
                <h4 className="text-4xl font-bold text-sage-700">10+</h4>
                <p className="text-sage-500 font-medium">Anos de Experiência</p>
              </div>
              <div>
                <h4 className="text-4xl font-bold text-sage-700">500+</h4>
                <p className="text-sage-500 font-medium">Alunos Felizes</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
