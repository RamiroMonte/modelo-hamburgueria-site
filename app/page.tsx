import Image from "next/image";

export default function Home() {
  const whatsappLink = "https://wa.me/5511999999999";
  const whatsappMessage = "https://wa.me/5511999999999?text=Olá!%20Gostaria%20de%20fazer%20um%20pedido.";
  const phoneNumber = "(11) 99999-9999";
  const email = "contato@burgerhouse.com.br";
  const instagram = "@burgerhouse";
  const instagramLink = "https://instagram.com/burgerhouse";
  const address = "Rua dos Hambúrgueres, 123 - Centro, São Paulo - SP";
  const mapsLink = "https://www.google.com/maps/search/?api=1&query=Rua+dos+Hamburgueres+123+Centro+Sao+Paulo+SP";

  const menuItems = [
    {
      title: "Classic Burger",
      description: "Pão brioche, 180g de blend bovino, queijo cheddar, alface, tomate, cebola roxa e molho especial.",
      price: "R$ 32,90",
      image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop",
      badge: "Mais Vendido",
    },
    {
      title: "Bacon Lovers",
      description: "Pão australiano, 180g de blend, bacon crocante em tiras, queijo prato derretido e barbecue.",
      price: "R$ 38,90",
      image: "https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=400&h=300&fit=crop",
    },
    {
      title: "Double Smash",
      description: "Dois smash burgers de 90g, queijo cheddar duplo, picles, cebola caramelizada e mostarda dijon.",
      price: "R$ 42,90",
      image: "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=400&h=300&fit=crop",
      badge: "Novidade",
    },
    {
      title: "Cheese Salada",
      description: "Pão brioche, 150g de blend, queijo mussarela, alface americana, tomate e maionese verde.",
      price: "R$ 29,90",
      image: "https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?w=400&h=300&fit=crop",
    },
    {
      title: "BBQ Ranch",
      description: "Pão com gergelim, 200g de costela desfiada, onion rings, coleslaw e molho ranch.",
      price: "R$ 45,90",
      image: "https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?w=400&h=300&fit=crop",
    },
    {
      title: "Veggie Burger",
      description: "Hambúrguer de grão-de-bico, queijo coalho grelhado, rúcula, tomate seco e pesto.",
      price: "R$ 34,90",
      image: "https://images.unsplash.com/photo-1520072959219-c595dc870360?w=400&h=300&fit=crop",
    },
  ];

  const combos = [
    {
      title: "Combo Individual",
      description: "1 Burger + Batata Frita + Refrigerante 350ml",
      price: "R$ 49,90",
      icon: "1",
    },
    {
      title: "Combo Duplo",
      description: "2 Burgers + Batata Grande + 2 Refrigerantes",
      price: "R$ 89,90",
      icon: "2",
    },
    {
      title: "Combo Família",
      description: "4 Burgers + 2 Batatas + 4 Refrigerantes",
      price: "R$ 159,90",
      icon: "4",
    },
  ];

  const features = [
    { icon: "🍔", title: "100% Artesanal", desc: "Blend exclusivo preparado diariamente" },
    { icon: "🔥", title: "Na Brasa", desc: "Grelhado na chapa com aquele defumado" },
    { icon: "🚀", title: "Delivery Rápido", desc: "Entrega em até 40 minutos" },
    { icon: "⭐", title: "5 Estrelas", desc: "Mais de 500 avaliações positivas" },
  ];

  const hours = [
    { day: "Segunda a Quinta", time: "18h às 23h" },
    { day: "Sexta e Sábado", time: "18h às 00h" },
    { day: "Domingo", time: "18h às 22h" },
  ];

  return (
    <div className="min-h-screen bg-neutral-950 text-gray-100 font-sans antialiased">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-neutral-950/95 backdrop-blur-sm border-b border-neutral-800">
        <div className="mx-auto max-w-7xl px-4">
          <div className="flex items-center justify-between py-3 md:py-4">
            <a href="#inicio" className="flex items-center gap-2">
              <div className="w-10 h-10 md:w-12 md:h-12 bg-gradient-to-br from-orange-500 to-red-600 rounded-full flex items-center justify-center">
                <span className="text-2xl">🍔</span>
              </div>
              <div>
                <span className="text-lg md:text-2xl font-black text-white">BURGER</span>
                <span className="text-lg md:text-2xl font-black text-orange-500">HOUSE</span>
              </div>
            </a>
            <nav className="hidden lg:flex items-center gap-8">
              <a href="#inicio" className="text-gray-300 hover:text-orange-500 font-medium transition-colors">Início</a>
              <a href="#cardapio" className="text-gray-300 hover:text-orange-500 font-medium transition-colors">Cardápio</a>
              <a href="#sobre" className="text-gray-300 hover:text-orange-500 font-medium transition-colors">Sobre</a>
              <a href="#contato" className="text-gray-300 hover:text-orange-500 font-medium transition-colors">Contato</a>
            </nav>
            <a
              href={whatsappMessage}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white font-bold px-4 py-2 md:px-6 md:py-3 rounded-full transition-all hover:shadow-lg hover:shadow-orange-500/25 hover:-translate-y-0.5 flex items-center gap-2 text-sm md:text-base"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
              <span className="hidden sm:inline">Pedir Agora</span>
              <span className="sm:hidden">Pedir</span>
            </a>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section id="inicio" className="relative min-h-screen flex items-center pt-20">
        <div className="absolute inset-0 bg-gradient-to-br from-neutral-950 via-neutral-900 to-neutral-950">
          <div className="absolute inset-0 opacity-30">
            <div className="absolute top-20 left-10 w-72 h-72 bg-orange-500 rounded-full blur-[120px]"></div>
            <div className="absolute bottom-20 right-10 w-96 h-96 bg-red-600 rounded-full blur-[150px]"></div>
          </div>
        </div>
        <div className="relative mx-auto max-w-7xl px-4 w-full py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-orange-500/20 backdrop-blur-sm border border-orange-500/30 text-orange-400 px-4 py-2 rounded-full text-sm font-medium mb-6">
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                Aberto agora - Delivery disponível
              </div>
              <h1 className="text-5xl md:text-7xl font-black text-white leading-tight mb-6">
                O Melhor <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-red-500">Hambúrguer</span> da Cidade
              </h1>
              <p className="text-xl text-gray-400 mb-8 leading-relaxed">
                Blend artesanal, ingredientes frescos e aquele sabor que só quem ama hambúrguer de verdade conhece. Peça agora pelo WhatsApp!
              </p>
              <div className="flex flex-col sm:flex-row gap-4 mb-10">
                <a
                  href={whatsappMessage}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-3 bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white font-bold px-8 py-4 rounded-full transition-all hover:shadow-xl hover:shadow-orange-500/30 hover:-translate-y-1 text-lg"
                >
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                  Fazer Pedido
                </a>
                <a
                  href="#cardapio"
                  className="inline-flex items-center justify-center gap-2 bg-white/5 backdrop-blur-sm border border-white/10 text-white hover:bg-white/10 font-semibold px-8 py-4 rounded-full transition-all text-lg"
                >
                  Ver Cardápio
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                </a>
              </div>
              <div className="flex items-center gap-6">
                <div className="flex -space-x-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-400 to-red-500 border-2 border-neutral-950 flex items-center justify-center text-sm">⭐</div>
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-yellow-400 to-orange-500 border-2 border-neutral-950 flex items-center justify-center text-sm">⭐</div>
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-red-400 to-pink-500 border-2 border-neutral-950 flex items-center justify-center text-sm">⭐</div>
                </div>
                <div>
                  <p className="text-white font-bold">4.9 no iFood</p>
                  <p className="text-gray-500 text-sm">+500 avaliações</p>
                </div>
              </div>
            </div>
            <div className="relative hidden lg:block">
              <div className="relative w-full aspect-square">
                <div className="absolute inset-0 bg-gradient-to-br from-orange-500/20 to-red-600/20 rounded-full blur-3xl"></div>
                <Image
                  src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&h=600&fit=crop"
                  alt="Hambúrguer artesanal"
                  fill
                  className="object-contain drop-shadow-2xl"
                  priority
                />
              </div>
              {/* Floating badges */}
              <div className="absolute top-10 -left-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-4 animate-bounce">
                <p className="text-3xl mb-1">🔥</p>
                <p className="text-white font-bold text-sm">Na Brasa</p>
              </div>
              <div className="absolute bottom-20 -right-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-4">
                <p className="text-orange-500 font-black text-2xl">180g</p>
                <p className="text-gray-400 text-sm">Blend bovino</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-8 bg-gradient-to-r from-orange-500 to-red-600">
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {features.map((feature, index) => (
              <div key={index} className="flex items-center gap-4 text-white py-4">
                <span className="text-4xl">{feature.icon}</span>
                <div>
                  <h3 className="font-bold">{feature.title}</h3>
                  <p className="text-orange-100 text-sm">{feature.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cardápio */}
      <section id="cardapio" className="py-20 bg-neutral-950">
        <div className="mx-auto max-w-7xl px-4">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-orange-500 font-bold text-sm uppercase tracking-wider">Nosso Menu</span>
            <h2 className="text-4xl md:text-5xl font-black text-white mt-2 mb-4">
              Cardápio
            </h2>
            <p className="text-gray-400 text-lg">
              Hambúrgueres artesanais feitos com muito amor e ingredientes selecionados.
            </p>
          </div>

          {/* Menu Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {menuItems.map((item, index) => (
              <div
                key={index}
                className="group bg-neutral-900 border border-neutral-800 rounded-3xl overflow-hidden hover:border-orange-500/50 transition-all duration-300 hover:-translate-y-1"
              >
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-neutral-900 via-transparent to-transparent" />
                  {item.badge && (
                    <div className="absolute top-4 left-4 bg-gradient-to-r from-orange-500 to-red-600 text-white text-xs font-bold px-3 py-1 rounded-full">
                      {item.badge}
                    </div>
                  )}
                </div>
                <div className="p-6">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="text-xl font-bold text-white">{item.title}</h3>
                    <span className="text-orange-500 font-black text-lg">{item.price}</span>
                  </div>
                  <p className="text-gray-400 text-sm mb-4 line-clamp-2">{item.description}</p>
                  <a
                    href={`${whatsappMessage}%20Quero%20pedir%20${item.title}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-orange-500 hover:text-orange-400 font-semibold text-sm transition-colors"
                  >
                    Pedir agora
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* Combos */}
          <div className="text-center mb-8">
            <h3 className="text-2xl md:text-3xl font-black text-white">Combos Especiais</h3>
            <p className="text-gray-400 mt-2">Monte seu pedido e economize!</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {combos.map((combo, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-neutral-900 to-neutral-800 border border-neutral-700 rounded-3xl p-6 text-center hover:border-orange-500/50 transition-all"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white font-black text-2xl">{combo.icon}</span>
                </div>
                <h4 className="text-xl font-bold text-white mb-2">{combo.title}</h4>
                <p className="text-gray-400 text-sm mb-4">{combo.description}</p>
                <p className="text-orange-500 font-black text-2xl mb-4">{combo.price}</p>
                <a
                  href={`${whatsappMessage}%20Quero%20o%20${combo.title}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white font-bold px-6 py-3 rounded-full transition-all w-full"
                >
                  Pedir Combo
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sobre */}
      <section id="sobre" className="py-20 bg-neutral-900">
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <div className="relative h-[500px] rounded-3xl overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?w=600&h=700&fit=crop"
                  alt="Cozinha da hamburgueria"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-900/80 to-transparent" />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-gradient-to-br from-orange-500 to-red-600 p-6 rounded-3xl hidden lg:block">
                <p className="text-5xl font-black text-white">5+</p>
                <p className="text-orange-100">Anos de experiência</p>
              </div>
            </div>
            <div>
              <span className="text-orange-500 font-bold text-sm uppercase tracking-wider">Nossa História</span>
              <h2 className="text-4xl md:text-5xl font-black text-white mt-2 mb-6">
                Paixão por hambúrguer de verdade
              </h2>
              <p className="text-gray-400 text-lg leading-relaxed mb-6">
                A <strong className="text-white">Burger House</strong> nasceu do sonho de criar o hambúrguer perfeito.
                Tudo começou em uma pequena cozinha, testando receitas, blend de carnes e combinações de ingredientes
                até chegarmos ao sabor que conquistou a cidade.
              </p>
              <p className="text-gray-400 text-lg leading-relaxed mb-8">
                Hoje, cada hambúrguer que sai da nossa cozinha carrega a mesma paixão do primeiro dia:
                ingredientes frescos, carne de qualidade e aquele carinho que só quem ama o que faz consegue entregar.
              </p>
              <div className="grid sm:grid-cols-2 gap-4 mb-8">
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-orange-500/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg className="w-4 h-4 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                  </div>
                  <span className="text-gray-300">Blend bovino artesanal</span>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-orange-500/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg className="w-4 h-4 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                  </div>
                  <span className="text-gray-300">Pão fresco todo dia</span>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-orange-500/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg className="w-4 h-4 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                  </div>
                  <span className="text-gray-300">Molhos caseiros</span>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-orange-500/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg className="w-4 h-4 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                  </div>
                  <span className="text-gray-300">Entrega rápida</span>
                </div>
              </div>
              <a
                href={whatsappMessage}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white font-bold px-6 py-3 rounded-full transition-all"
              >
                Conhecer mais
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-orange-600 via-red-600 to-red-700 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-0 w-96 h-96 bg-yellow-400 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-orange-300 rounded-full translate-x-1/2 translate-y-1/2 blur-3xl"></div>
        </div>
        <div className="relative mx-auto max-w-4xl px-4 text-center">
          <span className="text-6xl mb-6 block">🍔</span>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6">
            Bateu aquela fome?
          </h2>
          <p className="text-xl text-orange-100 mb-8 max-w-2xl mx-auto">
            Faça seu pedido agora pelo WhatsApp e receba seu hambúrguer quentinho em até 40 minutos!
          </p>
          <a
            href={whatsappMessage}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-3 bg-white hover:bg-gray-100 text-orange-600 font-black px-10 py-5 rounded-full transition-all hover:shadow-2xl hover:-translate-y-1 text-xl"
          >
            <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
            Pedir pelo WhatsApp
          </a>
        </div>
      </section>

      {/* Contato */}
      <section id="contato" className="py-20 bg-neutral-950">
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <span className="text-orange-500 font-bold text-sm uppercase tracking-wider">Contato</span>
              <h2 className="text-4xl md:text-5xl font-black text-white mt-2 mb-6">
                Fale com a gente
              </h2>
              <p className="text-gray-400 text-lg mb-8">
                Tire suas dúvidas, faça sugestões ou simplesmente peça seu hambúrguer favorito!
              </p>
              <div className="space-y-4">
                <a href={whatsappMessage} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-4 bg-neutral-900 rounded-2xl hover:bg-neutral-800 transition-colors group border border-neutral-800">
                  <div className="w-14 h-14 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center flex-shrink-0">
                    <svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                  </div>
                  <div>
                    <p className="font-bold text-white group-hover:text-green-400 transition-colors">WhatsApp</p>
                    <p className="text-green-500 font-medium">{phoneNumber}</p>
                  </div>
                </a>
                <a href={`mailto:${email}`} className="flex items-center gap-4 p-4 bg-neutral-900 rounded-2xl hover:bg-neutral-800 transition-colors group border border-neutral-800">
                  <div className="w-14 h-14 bg-gradient-to-br from-orange-500 to-red-600 rounded-2xl flex items-center justify-center flex-shrink-0">
                    <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                  </div>
                  <div>
                    <p className="font-bold text-white group-hover:text-orange-400 transition-colors">E-mail</p>
                    <p className="text-gray-400 font-medium">{email}</p>
                  </div>
                </a>
                <a href={instagramLink} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-4 bg-neutral-900 rounded-2xl hover:bg-neutral-800 transition-colors group border border-neutral-800">
                  <div className="w-14 h-14 bg-gradient-to-br from-purple-600 via-pink-500 to-orange-400 rounded-2xl flex items-center justify-center flex-shrink-0">
                    <svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                  </div>
                  <div>
                    <p className="font-bold text-white group-hover:text-pink-400 transition-colors">Instagram</p>
                    <p className="text-pink-500 font-medium">{instagram}</p>
                  </div>
                </a>
              </div>
            </div>
            <div>
              <div className="bg-neutral-900 rounded-3xl p-8 h-full border border-neutral-800">
                <div className="flex items-start gap-4 mb-6">
                  <div className="w-14 h-14 bg-orange-500/20 rounded-2xl flex items-center justify-center flex-shrink-0">
                    <svg className="w-7 h-7 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                  </div>
                  <div>
                    <p className="font-bold text-white text-lg">Horário de Funcionamento</p>
                    <p className="text-gray-400 mt-1">Delivery e retirada no local</p>
                  </div>
                </div>
                <div className="space-y-3 mb-8">
                  {hours.map((item, index) => (
                    <div key={index} className="flex items-center justify-between py-3 border-b border-neutral-800 last:border-0">
                      <span className="text-gray-300">{item.day}</span>
                      <span className="text-orange-500 font-bold">{item.time}</span>
                    </div>
                  ))}
                </div>
                <div className="flex items-start gap-4 mb-6">
                  <div className="w-14 h-14 bg-red-500/20 rounded-2xl flex items-center justify-center flex-shrink-0">
                    <svg className="w-7 h-7 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                  </div>
                  <div>
                    <p className="font-bold text-white text-lg">Nosso Endereço</p>
                    <p className="text-gray-400 mt-1">{address}</p>
                  </div>
                </div>
                <a
                  href={mapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full bg-neutral-800 hover:bg-neutral-700 text-white font-bold px-6 py-4 rounded-2xl transition-colors"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" /></svg>
                  Ver no Google Maps
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-neutral-900 border-t border-neutral-800">
        <div className="mx-auto max-w-7xl px-4 py-12">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Logo */}
            <div className="lg:col-span-1">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-600 rounded-full flex items-center justify-center">
                  <span className="text-2xl">🍔</span>
                </div>
                <div>
                  <span className="text-2xl font-black text-white">BURGER</span>
                  <span className="text-2xl font-black text-orange-500">HOUSE</span>
                </div>
              </div>
              <p className="text-gray-400 mb-6 leading-relaxed">
                O melhor hambúrguer artesanal da cidade. Feito com amor e ingredientes de qualidade.
              </p>
              <div className="flex gap-3">
                <a href={instagramLink} target="_blank" rel="noopener noreferrer" className="w-11 h-11 bg-neutral-800 hover:bg-gradient-to-br hover:from-purple-600 hover:via-pink-500 hover:to-orange-400 rounded-xl flex items-center justify-center transition-all hover:scale-110">
                  <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                </a>
                <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="w-11 h-11 bg-neutral-800 hover:bg-green-600 rounded-xl flex items-center justify-center transition-all hover:scale-110">
                  <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                </a>
              </div>
            </div>

            {/* Menu */}
            <div>
              <h3 className="text-white font-bold text-lg mb-6">Cardápio</h3>
              <ul className="space-y-3">
                <li><a href="#cardapio" className="text-gray-400 hover:text-orange-500 transition-colors flex items-center gap-2"><span className="text-orange-500">›</span> Hambúrgueres</a></li>
                <li><a href="#cardapio" className="text-gray-400 hover:text-orange-500 transition-colors flex items-center gap-2"><span className="text-orange-500">›</span> Combos</a></li>
                <li><a href="#cardapio" className="text-gray-400 hover:text-orange-500 transition-colors flex items-center gap-2"><span className="text-orange-500">›</span> Porções</a></li>
                <li><a href="#cardapio" className="text-gray-400 hover:text-orange-500 transition-colors flex items-center gap-2"><span className="text-orange-500">›</span> Bebidas</a></li>
              </ul>
            </div>

            {/* Links */}
            <div>
              <h3 className="text-white font-bold text-lg mb-6">Links</h3>
              <ul className="space-y-3">
                <li><a href="#inicio" className="text-gray-400 hover:text-orange-500 transition-colors flex items-center gap-2"><span className="text-orange-500">›</span> Início</a></li>
                <li><a href="#sobre" className="text-gray-400 hover:text-orange-500 transition-colors flex items-center gap-2"><span className="text-orange-500">›</span> Sobre</a></li>
                <li><a href="#contato" className="text-gray-400 hover:text-orange-500 transition-colors flex items-center gap-2"><span className="text-orange-500">›</span> Contato</a></li>
              </ul>
            </div>

            {/* Contato */}
            <div>
              <h3 className="text-white font-bold text-lg mb-6">Contato</h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-green-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-green-400">📱</span>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">WhatsApp</p>
                    <p className="text-white font-medium">{phoneNumber}</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-orange-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-orange-400">📍</span>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Endereço</p>
                    <p className="text-white font-medium text-sm">{address}</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-neutral-800">
          <div className="mx-auto max-w-7xl px-4 py-6">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <p className="text-sm text-gray-500">
                © {new Date().getFullYear()} <span className="text-orange-500">Burger House</span>. Todos os direitos reservados.
              </p>
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <span>Feito com</span>
                <span className="text-red-500">❤</span>
                <span>e muita fome</span>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* WhatsApp Float Button */}
      <a
        href={whatsappMessage}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 rounded-full flex items-center justify-center shadow-lg hover:shadow-xl hover:shadow-green-500/30 transition-all hover:scale-110 group"
        aria-label="Pedir pelo WhatsApp"
      >
        <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
        <span className="absolute right-full mr-4 bg-white text-gray-800 px-4 py-2 rounded-lg shadow-lg text-sm font-bold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
          Fazer pedido!
        </span>
      </a>
    </div>
  );
}
