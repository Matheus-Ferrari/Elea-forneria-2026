/*
 * ELEA À MESA: pratos do cardápio visual (página do QR Code das mesas: elea-a-mesa.html).
 * Edite só este arquivo para mudar pratos, ordem, preços e fotos.
 *
 * - A ordem dos arrays é a ordem na página. Categoria sem prato não aparece.
 * - preco: número em reais, ou null (sem preço, mostra o "selo" no lugar).
 * - fotos: uma ou mais. A 1ª é a do card; no detalhe todas aparecem, deslizando para o lado.
 *   Fotos de assets/img/pratos-recorte/ (pratos sem fundo) ganham sozinhas um fundo de linho.
 * - video: { src: ".mp4", poster: "imagem" } do prato (opcional), em assets/img/video/. Abre PRIMEIRO no detalhe,
 *   tocando sem som (botão liga o som), e o card ganha o selo "Vídeo". null enquanto não houver.
 * - destaque: true = card grande, com a foto na largura toda.
 *
 * Textos e preços: os mesmos do cardápio (fonte/paginas/cardapio.html, stories "Cardápio!" do Instagram, ~jul/2026).
 * "Sugestões da casa": nome e descrição oficiais do Instagram, sem preço (não estão na carta transcrita).
 * Só entram pratos que já têm foto no site. Sobremesas e vinhos ainda não têm foto: ficam no cardápio completo.
 */
export const CATEGORIAS = [
  { id: "compartilhar", nome: "Para compartilhar", sub: "Antipasti" },
  { id: "principais", nome: "Principais", sub: "Massas frescas e pratos da casa" },
  { id: "sugestoes", nome: "Sugestões da casa", sub: "Pergunte à equipe se estão no menu de hoje" },
  { id: "pizzas", nome: "Pizzas", sub: "Do forno", nota: "*Consulte opções veganas com a nossa equipe." },
  { id: "paes", nome: "Pães por encomenda", sub: "Forneria", nota: 'Encomendas com 24h de antecedência, para retirar na Elea. <a href="encomendas.html">Fazer encomenda</a>' },
];

export const PRATOS = [
  // Para compartilhar
  { id: "mil-folhas-de-atum", categoria: "compartilhar", nome: "Mil-folhas de atum", preco: 88, destaque: true,
    descricao: "Crudo de atum, azeite de laranja, coalhada de ovelha, uvas assadas e bottarga entre camadas crocantes de massa filo.",
    fotos: [{ src: "assets/img/pratos-recorte/mil-folhas-atum.webp", alt: "Mil-folhas de atum em camadas crocantes, com uvas e ervas frescas" }],
    video: { src: "assets/img/video/mil-folhas-atum.mp4", poster: "assets/img/video/mil-folhas-atum.webp" } },
  { id: "burrata", categoria: "compartilhar", nome: "Burrata com presunto, pesto e tomates", preco: 74,
    descricao: "Com picles doce de tomate, pesto da casa, castanha de baru e focaccia de fermentação natural. Pode acompanhar prosciutto ou escabeche de abobrinha (R$ 20 | R$ 14).",
    fotos: [{ src: "assets/img/pratos/burrata-presunto.webp", alt: "Burrata com prosciutto em rosa, tomates no ramo, pesto da casa e focaccia tostada" }], video: null },

  // Principais
  { id: "caramelle", categoria: "principais", nome: "Caramelle", preco: 89, destaque: true,
    descricao: "Pasta fresca recheada com ragu de copa lombo suíno ao pomodoro, fonduta de coalhada de ovelha e pangrattato.",
    fotos: [{ src: "assets/img/pratos-recorte/caramelle.webp", alt: "Caramelle sobre fonduta, com azeite de ervas e pangrattato" }], video: null },
  { id: "orecchiette", categoria: "principais", nome: "Orecchiette", preco: 86,
    descricao: "Pasta grano duro feita na casa, linguiça finocchiona, friarielli, peperoncino, pangrattato e queijo de ovelha.",
    fotos: [{ src: "assets/img/pratos-recorte/orecchiette.webp", alt: "Orecchiette com folhas e queijo ralado" }], video: null },
  { id: "tortelli-di-ossobuco", categoria: "principais", nome: "Tortelli di ossobuco", preco: 82,
    descricao: "Pasta fresca recheada com ragu de ossobuco bovino, manteiga noisette, queijo tulha e melaço de cebola.",
    fotos: [{ src: "assets/img/pratos-recorte/ig-tortelli.webp", alt: "Tortelli com queijo ralado e manteiga" }], video: null },
  { id: "papardelle-portobello", categoria: "principais", nome: "Papardelle & portobello", preco: 79,
    descricao: "Pasta fresca, portobello, espinafre aglio & olio, manteiga noisette e ricota fresca.",
    fotos: [{ src: "assets/img/pratos/pappardelle.webp", alt: "Pappardelle com cogumelos e folhas" }], video: null },
  { id: "cotoletta-alla-milanese", categoria: "principais", nome: "Cotoletta alla milanese", preco: 93,
    descricao: "Prime rib suíno empanado e frito em migas de pão da casa, picles de mostarda e aioli. Acompanha salada da casa.",
    fotos: [{ src: "assets/img/pratos/cotoletta.webp", alt: "Cotoletta empanada com osso, picles de mostarda, aioli e salada" }], video: null },

  // Sugestões da casa (Instagram, sem preço)
  { id: "bottoni-alla-nerano", categoria: "sugestoes", nome: "Bottoni alla Nerano", preco: null, selo: "Sugestão da casa", destaque: true,
    descricao: "Massa fresca recheada com stracciatella, alho confit, queijo tulha e siciliano. Finalizada na manteiga, limão e zucchini fritte.",
    fotos: [{ src: "assets/img/pratos-recorte/bottoni-nerano.webp", alt: "Bottoni alla Nerano: massa recheada com abobrinhas douradas em prato de cerâmica verde" }], video: null },
  { id: "ancho-angus", categoria: "sugestoes", nome: "Ancho Angus", preco: null, selo: "Sugestão da casa",
    descricao: "Ancho Angus 250 g, creme de couve-flor tostada, couve-de-bruxelas assada e cebola.",
    fotos: [{ src: "assets/img/pratos-recorte/ancho-angus.webp", alt: "Ancho Angus fatiado, rosado por dentro, com couves-de-bruxelas e pétalas de cebola" }], video: null },
  { id: "fregola-gamberi-cozze", categoria: "sugestoes", nome: "Fregola, gamberi & cozze", preco: null, selo: "Sugestão da casa",
    descricao: "Pasta grano duro mantecada em pomodoro, chorizo espanhol, mexilhões e peperoncino. Camarão e aioli nero para coroar.",
    fotos: [{ src: "assets/img/pratos-recorte/fregola-gamberi-cozze.webp", alt: "Fregola avermelhada com camarões, mexilhões e aioli nero" }], video: null },

  // Pizzas
  { id: "cipolla", categoria: "pizzas", nome: "Cipolla", preco: 69, destaque: true,
    descricao: "Pizza bianca, mozzarella, requeijão de corte, cebolas tostadas, creme de cebola, melaço de cebola e ciboulette.",
    fotos: [{ src: "assets/img/pratos-recorte/ig-pizza.webp", alt: "Pizza bianca com cebolas tostadas, melaço de cebola e ciboulette" }], video: null },
  { id: "pancetta", categoria: "pizzas", nome: "Pancetta", preco: 72,
    descricao: "Pelati, pancetta curada, requeijão de corte, gorgonzola dolce e espinafre aglio & olio.",
    fotos: [{ src: "assets/img/pratos/pizza-salame.webp", alt: "Pizza de forno com pancetta, espinafre e gorgonzola" }], video: null },

  // Pães por encomenda
  { id: "focaccia-tomilho-alecrim", categoria: "paes", nome: "Focaccia tomilho & alecrim", preco: 58,
    descricao: "Focaccia de fermentação natural. Aproximadamente 900 g.",
    fotos: [{ src: "assets/img/forneria/focaccia-tomilho-alecrim.webp", alt: "Focaccias de tomilho e alecrim douradas sobre a mesa de madeira" }], video: null },
  { id: "focaccia-azeitonas", categoria: "paes", nome: "Focaccia azeitonas", preco: 68,
    descricao: "Focaccia de fermentação natural. Aproximadamente 900 g.",
    fotos: [{ src: "assets/img/forneria/focaccia-azeitonas.webp", alt: "Focaccias de azeitonas empilhadas sobre tábua de madeira" }], video: null },
  { id: "focaccia-pesto-coalhada", categoria: "paes", nome: "Focaccia pesto & coalhada de ovelha", preco: 68,
    descricao: "Focaccia de fermentação natural. Aproximadamente 900 g.",
    fotos: [{ src: "assets/img/forneria/focaccia-pesto-coalhada.webp", alt: "Focaccia com pesto e coalhada de ovelha em travessa" }], video: null },
  { id: "tortano", categoria: "paes", nome: "Tortano", preco: 72,
    descricao: "Pão recheado da forneria, por encomenda.",
    fotos: [{ src: "assets/img/forneria/tortano.webp", alt: "Tortano recheado, com uma fatia cortada mostrando o recheio" }], video: null },
];
