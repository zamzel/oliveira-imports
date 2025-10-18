import { useState, useEffect, useRef } from 'react';
import { Shield, Zap, MessageCircle, Package, MapPin, Clock, Phone, Instagram, Smartphone, Headphones, ChevronLeft, ChevronRight } from 'lucide-react';

const iPhones = [
  {
    id: 1,
    name: 'iPhone 15 Pro Max',
    storage: '256GB',
    price: 7899,
    image: 'https://images.pexels.com/photos/788946/pexels-photo-788946.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    id: 2,
    name: 'iPhone 15 Pro',
    storage: '128GB',
    price: 6999,
    image: 'https://images.pexels.com/photos/699122/pexels-photo-699122.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    id: 3,
    name: 'iPhone 15',
    storage: '128GB',
    price: 5499,
    image: 'https://images.pexels.com/photos/1092644/pexels-photo-1092644.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    id: 4,
    name: 'iPhone 14 Pro Max',
    storage: '256GB',
    price: 6499,
    image: 'https://images.pexels.com/photos/788946/pexels-photo-788946.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    id: 5,
    name: 'iPhone 14 Pro',
    storage: '128GB',
    price: 5899,
    image: 'https://images.pexels.com/photos/699122/pexels-photo-699122.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    id: 6,
    name: 'iPhone 14',
    storage: '128GB',
    price: 4799,
    image: 'https://images.pexels.com/photos/1092644/pexels-photo-1092644.jpeg?auto=compress&cs=tinysrgb&w=800'
  }
];

const xiaomiProducts = [
  {
    id: 7,
    name: 'Xiaomi 14 Pro',
    storage: '512GB',
    price: 4299,
    image: 'https://images.pexels.com/photos/1092644/pexels-photo-1092644.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    id: 8,
    name: 'Xiaomi 13T Pro',
    storage: '256GB',
    price: 3499,
    image: 'https://images.pexels.com/photos/699122/pexels-photo-699122.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    id: 9,
    name: 'Xiaomi Redmi Note 13 Pro',
    storage: '256GB',
    price: 2199,
    image: 'https://images.pexels.com/photos/788946/pexels-photo-788946.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    id: 10,
    name: 'Xiaomi 14',
    storage: '256GB',
    price: 3799,
    image: 'https://images.pexels.com/photos/1092644/pexels-photo-1092644.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    id: 11,
    name: 'Xiaomi Poco X6 Pro',
    storage: '256GB',
    price: 1899,
    image: 'https://images.pexels.com/photos/699122/pexels-photo-699122.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    id: 12,
    name: 'Xiaomi Redmi Note 12',
    storage: '128GB',
    price: 1399,
    image: 'https://images.pexels.com/photos/788946/pexels-photo-788946.jpeg?auto=compress&cs=tinysrgb&w=800'
  }
];

const accessories = [
  {
    id: 13,
    name: 'AirPods Pro 2',
    description: 'Fone Bluetooth Apple',
    price: 1899,
    image: 'https://images.pexels.com/photos/3825517/pexels-photo-3825517.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    id: 14,
    name: 'Apple Watch Series 9',
    description: 'Smartwatch GPS 45mm',
    price: 3999,
    image: 'https://images.pexels.com/photos/437038/pexels-photo-437038.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    id: 15,
    name: 'Carregador Turbo 65W',
    description: 'Carregamento rápido',
    price: 89,
    image: 'https://images.pexels.com/photos/4526404/pexels-photo-4526404.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    id: 16,
    name: 'Fone JBL Tune 510BT',
    description: 'Bluetooth On-Ear',
    price: 249,
    image: 'https://images.pexels.com/photos/3587478/pexels-photo-3587478.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    id: 17,
    name: 'Capa Premium MagSafe',
    description: 'Proteção total iPhone',
    price: 129,
    image: 'https://images.pexels.com/photos/3825517/pexels-photo-3825517.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    id: 18,
    name: 'Película 9D Xiaomi',
    description: 'Proteção de tela completa',
    price: 49,
    image: 'https://images.pexels.com/photos/699122/pexels-photo-699122.jpeg?auto=compress&cs=tinysrgb&w=800'
  }
];

function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const iPhonesRef = useRef<HTMLDivElement>(null);
  const xiaomiRef = useRef<HTMLDivElement>(null);
  const accessoriesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scroll = (ref: React.RefObject<HTMLDivElement>, direction: 'left' | 'right') => {
    if (ref.current) {
      const scrollAmount = ref.current.offsetWidth * 0.8;
      ref.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const getWhatsAppLink = (productName: string, storage?: string) => {
    const message = storage
      ? `Olá! Tenho interesse no ${productName} ${storage}`
      : `Olá! Tenho interesse no ${productName}`;
    return `https://wa.me/5511999999999?text=${encodeURIComponent(message)}`;
  };

  return (
    <div className="min-h-screen bg-zinc-950">
      <header className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-zinc-900/95 backdrop-blur-md shadow-lg shadow-black/50' : 'bg-transparent'}`}>
        <nav className="container mx-auto px-6 py-4 flex items-center justify-between">
          <img src="/ef4d92a2-d598-4f48-a7cc-08ac2398cf2d.png" alt="Oliveira Imports" className="h-12 md:h-14 w-12 md:w-14 object-cover rounded-full" />

          <div className="hidden md:flex items-center gap-8">
            <button onClick={() => scrollToSection('inicio')} className="text-gray-300 hover:text-emerald-400 transition-colors font-medium">Início</button>
            <button onClick={() => scrollToSection('iphones')} className="text-gray-300 hover:text-emerald-400 transition-colors font-medium">iPhones</button>
            <button onClick={() => scrollToSection('xiaomi')} className="text-gray-300 hover:text-emerald-400 transition-colors font-medium">Xiaomi</button>
            <button onClick={() => scrollToSection('acessorios')} className="text-gray-300 hover:text-emerald-400 transition-colors font-medium">Acessórios</button>
            <a
              href="https://wa.me/5511999999999"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gradient-to-r from-emerald-500 to-emerald-600 text-white px-6 py-2.5 rounded-full font-semibold hover:from-emerald-600 hover:to-emerald-700 transition-all transform hover:scale-105 shadow-lg shadow-emerald-500/30 flex items-center gap-2"
            >
              <MessageCircle size={18} />
              Fale Conosco
            </a>
          </div>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-gray-300 hover:text-emerald-400"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </nav>

        {mobileMenuOpen && (
          <div className="md:hidden bg-zinc-900 border-t border-zinc-800">
            <div className="container mx-auto px-6 py-4 flex flex-col gap-4">
              <button onClick={() => scrollToSection('inicio')} className="text-gray-300 hover:text-emerald-400 transition-colors font-medium text-left">Início</button>
              <button onClick={() => scrollToSection('iphones')} className="text-gray-300 hover:text-emerald-400 transition-colors font-medium text-left">iPhones</button>
              <button onClick={() => scrollToSection('xiaomi')} className="text-gray-300 hover:text-emerald-400 transition-colors font-medium text-left">Xiaomi</button>
              <button onClick={() => scrollToSection('acessorios')} className="text-gray-300 hover:text-emerald-400 transition-colors font-medium text-left">Acessórios</button>
              <a
                href="https://wa.me/5511999999999"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gradient-to-r from-emerald-500 to-emerald-600 text-white px-6 py-2.5 rounded-full font-semibold text-center flex items-center justify-center gap-2"
              >
                <MessageCircle size={18} />
                Fale Conosco
              </a>
            </div>
          </div>
        )}
      </header>

      <section id="inicio" className="relative min-h-screen flex items-center justify-center px-6 pt-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-950/30 via-zinc-950 to-zinc-950"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(16,185,129,0.1),transparent_50%)]"></div>
        <div className="container mx-auto text-center relative z-10 py-20">
          <img src="/ef4d92a2-d598-4f48-a7cc-08ac2398cf2d.png" alt="Oliveira Imports" className="h-32 md:h-40 w-32 md:w-40 mx-auto mb-8 animate-fade-in object-cover rounded-full" />
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 animate-slide-up text-white">
            Celulares novos com <span className="text-emerald-400">garantia</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-400 mb-10 max-w-3xl mx-auto animate-slide-up-delay leading-relaxed">
            Os melhores preços da região em iPhone, Xiaomi e eletrônicos
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-slide-up-delay-2">
            <button
              onClick={() => scrollToSection('iphones')}
              className="bg-gradient-to-r from-emerald-500 to-emerald-600 text-white px-10 py-4 rounded-full text-lg font-bold hover:from-emerald-600 hover:to-emerald-700 transform hover:scale-105 transition-all shadow-xl shadow-emerald-500/30"
            >
              Ver Produtos
            </button>
            <a
              href="https://wa.me/5511999999999"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-zinc-800 text-white px-10 py-4 rounded-full text-lg font-bold hover:bg-zinc-700 transform hover:scale-105 transition-all shadow-xl border border-zinc-700 flex items-center gap-2"
            >
              <MessageCircle size={24} />
              Falar no WhatsApp
            </a>
          </div>
        </div>
      </section>

      <section id="iphones" className="py-20 px-6 bg-zinc-900/50">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center mb-6">
              <Smartphone className="text-emerald-400 mr-3" size={40} />
              <h2 className="text-4xl md:text-5xl font-bold text-white">iPhones Disponíveis</h2>
            </div>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Aparelhos novos, originais e com garantia. Qualidade Apple com o melhor preço.
            </p>
          </div>

          <div className="relative">
            <button
              onClick={() => scroll(iPhonesRef, 'left')}
              className="hidden md:flex absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10 bg-emerald-500 hover:bg-emerald-600 text-white p-3 rounded-full shadow-xl transition-all"
              aria-label="Anterior"
            >
              <ChevronLeft size={24} />
            </button>
            <button
              onClick={() => scroll(iPhonesRef, 'right')}
              className="hidden md:flex absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10 bg-emerald-500 hover:bg-emerald-600 text-white p-3 rounded-full shadow-xl transition-all"
              aria-label="Próximo"
            >
              <ChevronRight size={24} />
            </button>
            <div
              ref={iPhonesRef}
              className="overflow-x-auto hide-scrollbar -mx-6 px-6"
              style={{ scrollSnapType: 'x mandatory', scrollBehavior: 'smooth' }}
            >
              <div className="flex gap-6 pb-4">
            {iPhones.map((product, index) => (
              <div
                key={product.id}
                className="bg-zinc-800/50 backdrop-blur-sm rounded-2xl overflow-hidden hover:bg-zinc-800 transform hover:-translate-y-2 transition-all duration-300 border border-zinc-700/50 hover:border-emerald-500/50 group flex-shrink-0 w-[85vw] sm:w-[45vw] md:w-[380px]"
                style={{ animationDelay: `${index * 100}ms`, scrollSnapAlign: 'start' }}
              >
                <div className="relative h-64 bg-gradient-to-br from-zinc-800 to-zinc-900 overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4 px-4 py-2 rounded-full text-sm font-bold bg-emerald-500 text-white shadow-lg shadow-emerald-500/50">
                    NOVO
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold mb-2 text-white">{product.name}</h3>
                  <p className="text-gray-400 mb-4 font-medium">{product.storage}</p>
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <p className="text-sm text-gray-500">A partir de</p>
                      <p className="text-3xl font-bold text-emerald-400">R$ {product.price.toLocaleString('pt-BR')}</p>
                    </div>
                  </div>
                  <a
                    href={getWhatsAppLink(product.name, product.storage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full bg-gradient-to-r from-emerald-500 to-emerald-600 text-white text-center py-3 rounded-xl font-semibold hover:from-emerald-600 hover:to-emerald-700 transition-all transform hover:scale-105 shadow-lg shadow-emerald-500/30"
                  >
                    <MessageCircle className="inline-block mr-2" size={20} />
                    Comprar via WhatsApp
                  </a>
                </div>
              </div>
            ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="xiaomi" className="py-20 px-6 bg-zinc-950">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center mb-6">
              <Smartphone className="text-emerald-400 mr-3" size={40} />
              <h2 className="text-4xl md:text-5xl font-bold text-white">Xiaomi Disponíveis</h2>
            </div>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Tecnologia de ponta com o melhor custo-benefício do mercado.
            </p>
          </div>

          <div className="relative">
            <button
              onClick={() => scroll(xiaomiRef, 'left')}
              className="hidden md:flex absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10 bg-emerald-500 hover:bg-emerald-600 text-white p-3 rounded-full shadow-xl transition-all"
              aria-label="Anterior"
            >
              <ChevronLeft size={24} />
            </button>
            <button
              onClick={() => scroll(xiaomiRef, 'right')}
              className="hidden md:flex absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10 bg-emerald-500 hover:bg-emerald-600 text-white p-3 rounded-full shadow-xl transition-all"
              aria-label="Próximo"
            >
              <ChevronRight size={24} />
            </button>
            <div
              ref={xiaomiRef}
              className="overflow-x-auto hide-scrollbar -mx-6 px-6"
              style={{ scrollSnapType: 'x mandatory', scrollBehavior: 'smooth' }}
            >
              <div className="flex gap-6 pb-4">
            {xiaomiProducts.map((product, index) => (
              <div
                key={product.id}
                className="bg-zinc-800/50 backdrop-blur-sm rounded-2xl overflow-hidden hover:bg-zinc-800 transform hover:-translate-y-2 transition-all duration-300 border border-zinc-700/50 hover:border-emerald-500/50 group flex-shrink-0 w-[85vw] sm:w-[45vw] md:w-[380px]"
                style={{ animationDelay: `${index * 100}ms`, scrollSnapAlign: 'start' }}
              >
                <div className="relative h-64 bg-gradient-to-br from-zinc-800 to-zinc-900 overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4 px-4 py-2 rounded-full text-sm font-bold bg-emerald-500 text-white shadow-lg shadow-emerald-500/50">
                    NOVO
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold mb-2 text-white">{product.name}</h3>
                  <p className="text-gray-400 mb-4 font-medium">{product.storage}</p>
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <p className="text-sm text-gray-500">A partir de</p>
                      <p className="text-3xl font-bold text-emerald-400">R$ {product.price.toLocaleString('pt-BR')}</p>
                    </div>
                  </div>
                  <a
                    href={getWhatsAppLink(product.name, product.storage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full bg-gradient-to-r from-emerald-500 to-emerald-600 text-white text-center py-3 rounded-xl font-semibold hover:from-emerald-600 hover:to-emerald-700 transition-all transform hover:scale-105 shadow-lg shadow-emerald-500/30"
                  >
                    <MessageCircle className="inline-block mr-2" size={20} />
                    Comprar via WhatsApp
                  </a>
                </div>
              </div>
            ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="acessorios" className="py-20 px-6 bg-zinc-900/50">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center mb-6">
              <Headphones className="text-emerald-400 mr-3" size={40} />
              <h2 className="text-4xl md:text-5xl font-bold text-white">Acessórios e Eletrônicos</h2>
            </div>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Complete sua experiência com os melhores acessórios do mercado.
            </p>
          </div>

          <div className="relative">
            <button
              onClick={() => scroll(accessoriesRef, 'left')}
              className="hidden md:flex absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10 bg-emerald-500 hover:bg-emerald-600 text-white p-3 rounded-full shadow-xl transition-all"
              aria-label="Anterior"
            >
              <ChevronLeft size={24} />
            </button>
            <button
              onClick={() => scroll(accessoriesRef, 'right')}
              className="hidden md:flex absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10 bg-emerald-500 hover:bg-emerald-600 text-white p-3 rounded-full shadow-xl transition-all"
              aria-label="Próximo"
            >
              <ChevronRight size={24} />
            </button>
            <div
              ref={accessoriesRef}
              className="overflow-x-auto hide-scrollbar -mx-6 px-6"
              style={{ scrollSnapType: 'x mandatory', scrollBehavior: 'smooth' }}
            >
              <div className="flex gap-6 pb-4">
            {accessories.map((product, index) => (
              <div
                key={product.id}
                className="bg-zinc-800/50 backdrop-blur-sm rounded-2xl overflow-hidden hover:bg-zinc-800 transform hover:-translate-y-2 transition-all duration-300 border border-zinc-700/50 hover:border-emerald-500/50 group flex-shrink-0 w-[85vw] sm:w-[45vw] md:w-[380px]"
                style={{ animationDelay: `${index * 100}ms`, scrollSnapAlign: 'start' }}
              >
                <div className="relative h-64 bg-gradient-to-br from-zinc-800 to-zinc-900 overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2 text-white">{product.name}</h3>
                  <p className="text-gray-400 mb-4">{product.description}</p>
                  <div className="flex items-center justify-between mb-4">
                    <p className="text-2xl font-bold text-emerald-400">R$ {product.price.toLocaleString('pt-BR')}</p>
                  </div>
                  <a
                    href={getWhatsAppLink(product.name)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full bg-gradient-to-r from-emerald-500 to-emerald-600 text-white text-center py-3 rounded-xl font-semibold hover:from-emerald-600 hover:to-emerald-700 transition-all transform hover:scale-105 shadow-lg shadow-emerald-500/30"
                  >
                    <MessageCircle className="inline-block mr-2" size={20} />
                    Comprar via WhatsApp
                  </a>
                </div>
              </div>
            ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-zinc-950">
        <div className="container mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-white">
            Por que comprar na <span className="text-emerald-400">Oliveira Imports</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center p-8 bg-zinc-800/50 backdrop-blur-sm rounded-2xl hover:bg-zinc-800 transition-all border border-zinc-700/50 hover:border-emerald-500/50 group">
              <Shield className="mx-auto mb-4 text-emerald-400 group-hover:scale-110 transition-transform" size={48} />
              <h3 className="text-xl font-bold mb-2 text-white">Garantia Real</h3>
              <p className="text-gray-400">Produtos novos com garantia de fábrica</p>
            </div>
            <div className="text-center p-8 bg-zinc-800/50 backdrop-blur-sm rounded-2xl hover:bg-zinc-800 transition-all border border-zinc-700/50 hover:border-emerald-500/50 group">
              <Zap className="mx-auto mb-4 text-emerald-400 group-hover:scale-110 transition-transform" size={48} />
              <h3 className="text-xl font-bold mb-2 text-white">Entrega Rápida</h3>
              <p className="text-gray-400">Receba seu produto com agilidade</p>
            </div>
            <div className="text-center p-8 bg-zinc-800/50 backdrop-blur-sm rounded-2xl hover:bg-zinc-800 transition-all border border-zinc-700/50 hover:border-emerald-500/50 group">
              <MessageCircle className="mx-auto mb-4 text-emerald-400 group-hover:scale-110 transition-transform" size={48} />
              <h3 className="text-xl font-bold mb-2 text-white">Atendimento Premium</h3>
              <p className="text-gray-400">Suporte via WhatsApp sempre disponível</p>
            </div>
            <div className="text-center p-8 bg-zinc-800/50 backdrop-blur-sm rounded-2xl hover:bg-zinc-800 transition-all border border-zinc-700/50 hover:border-emerald-500/50 group">
              <Package className="mx-auto mb-4 text-emerald-400 group-hover:scale-110 transition-transform" size={48} />
              <h3 className="text-xl font-bold mb-2 text-white">Produtos Originais</h3>
              <p className="text-gray-400">100% originais e importados</p>
            </div>
          </div>
        </div>
      </section>

      <footer id="contato" className="bg-zinc-900 text-white py-16 px-6 border-t border-zinc-800">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
            <div>
              <img src="/ef4d92a2-d598-4f48-a7cc-08ac2398cf2d.png" alt="Oliveira Imports" className="h-16 w-16 mb-4 object-cover rounded-full" />
              <p className="text-gray-400 leading-relaxed">
                Sua loja especializada em celulares novos, principalmente iPhone e Xiaomi, além de eletrônicos e acessórios.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-4 text-emerald-400">Contato</h3>
              <div className="space-y-3">
                <a href="https://wa.me/5511999999999" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-gray-300 hover:text-emerald-400 transition-colors">
                  <MessageCircle size={20} />
                  <span>(11) 99999-9999</span>
                </a>
                <a href="tel:+5511999999999" className="flex items-center gap-3 text-gray-300 hover:text-emerald-400 transition-colors">
                  <Phone size={20} />
                  <span>(11) 99999-9999</span>
                </a>
                <a href="https://instagram.com/oliveiraimports" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-gray-300 hover:text-emerald-400 transition-colors">
                  <Instagram size={20} />
                  <span>@oliveiraimports</span>
                </a>
              </div>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-4 text-emerald-400">Horário de Atendimento</h3>
              <div className="space-y-3">
                <div className="flex items-start gap-3 text-gray-300">
                  <Clock size={20} className="mt-1 flex-shrink-0" />
                  <div>
                    <p>Segunda a Sexta: 9h às 18h</p>
                    <p>Sábado: 9h às 14h</p>
                    <p className="text-emerald-400 mt-2">Domingo: Fechado</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 text-gray-300 pt-4">
                  <MapPin size={20} className="mt-1 flex-shrink-0" />
                  <p>São Paulo, SP<br />Atendimento online e presencial</p>
                </div>
              </div>
            </div>
          </div>
          <div className="border-t border-zinc-800 pt-8 text-center text-gray-400">
            <p>&copy; 2025 Oliveira Imports - Todos os direitos reservados. Celulares novos com garantia.</p>
          </div>
        </div>
      </footer>

      <a
        href="https://wa.me/5511999999999"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white p-4 rounded-full shadow-2xl shadow-emerald-500/50 hover:from-emerald-600 hover:to-emerald-700 hover:scale-110 transition-all z-50 animate-bounce-slow"
        aria-label="Falar no WhatsApp"
      >
        <MessageCircle size={28} />
      </a>
    </div>
  );
}

export default App;
