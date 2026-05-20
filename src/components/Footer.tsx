const Footer = () => {
  return (
    <footer className="py-12 bg-sage-950 text-sage-500 border-t border-sage-900">
      <div className="container mx-auto px-4 text-center">
        <div className="mb-8">
          <span className="text-xl font-bold text-white block mb-2">Pratique Saúde Studio</span>
          <p className="text-sm">© {new Date().getFullYear()} - Todos os direitos reservados.</p>
        </div>
        <p className="text-xs max-w-lg mx-auto leading-relaxed">
          Desenvolvido com foco em resultados locais. Pratique Saúde Studio é referência em Pilates em São Bernardo do Campo, promovendo saúde e qualidade de vida.
        </p>
      </div>
    </footer>
  )
}

export default Footer
