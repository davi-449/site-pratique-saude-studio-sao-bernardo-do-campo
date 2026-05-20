import React from 'react'
import { Menu, X, Phone } from 'lucide-react'
import { Button } from '@/components/ui/button'

const Header = () => {
  const [isOpen, setIsOpen] = React.useState(false)

  const menuItems = [
    { label: 'Início', href: '#' },
    { label: 'Sobre', href: '#sobre' },
    { label: 'Modalidades', href: '#modalidades' },
    { label: 'Depoimentos', href: '#depoimentos' },
    { label: 'Contato', href: '#contato' },
  ]

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-sage-100">
      <div className="container mx-auto px-4 h-20 flex items-center justify-between">
        <a href="#" className="flex items-center space-x-2">
          <span className="text-2xl font-bold text-sage-700">Pratique Saúde</span>
        </a>

        {/* Desktop Menu */}
        <nav className="hidden md:flex items-center space-x-8">
          {menuItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-sage-600 hover:text-sage-900 transition-colors font-medium"
            >
              {item.label}
            </a>
          ))}
          <Button asChild>
            <a href="https://wa.me/5511963240346" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
              <Phone size={18} />
              Agende Agora
            </a>
          </Button>
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-sage-700"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Menu"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-sage-100 py-4 px-4 space-y-4 shadow-xl">
          {menuItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="block text-sage-600 hover:text-sage-900 transition-colors py-2 font-medium"
              onClick={() => setIsOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <Button className="w-full" asChild>
            <a href="https://wa.me/5511963240346" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2">
              <Phone size={18} />
              Agende Agora
            </a>
          </Button>
        </div>
      )}
    </header>
  )
}

export default Header
