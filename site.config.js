// Edite este arquivo para adaptar o modelo a cada hamburgueria.
window.BURGER_SITE = {
  demo: true,
  name: "Brasa & Pão",
  monogram: "BP",
  tagline: "Feito na brasa. Feito pra você.",
  heroTitle: "O SEU PRÓXIMO<br>HAMBÚRGUER<br><span>FAVORITO.</span>",
  heroCopy: "Pão macio, carne suculenta e ingredientes que fazem cada mordida valer a pena.",
  story: "A gente acredita que um bom hambúrguer começa com bons ingredientes e termina com todo mundo querendo mais. Por isso, cuidamos de cada detalhe — da chapa quente ao último molho.",
  footerText: "Feito com carinho e uma chapa bem quente.",
  whatsapp: "", // Ex.: 5511999999999 (código do país + DDD + número, sem símbolos)
  phone: "",
  instagram: "",
  address: "",
  city: "São Paulo, SP",
  mapsUrl: "",
  heroImage: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=2000&q=85",
  storyImage: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=1200&q=85",
  accentColor: "#e7a12d",
  highlights: ["Carne selecionada", "Pão fresquinho", "Feito na hora", "Sabor de verdade, sempre."],
  delivery: {
    available: true,
    fee: 5,
    minimum: 25,
    estimate: "40–60 min",
    areas: ["Centro", "Vila Nova", "Jardim América"]
  },
  hours: [
    { days: "Ter — Qui", time: "18h — 23h", weekdays: [2, 3, 4], opens: "18:00", closes: "23:00" },
    { days: "Sex — Dom", time: "18h — 00h", weekdays: [5, 6, 0], opens: "18:00", closes: "00:00" },
    { days: "Segunda", time: "Fechado", weekdays: [] }
  ],
  promotions: [
    {
      title: "Combo da casa",
      description: "Da Casa + batata individual + bebida lata.",
      price: 44.9,
      badge: "Sugestão da casa",
      code: ""
    },
    {
      title: "Quarta em dobro",
      description: "Na compra de dois hambúrgueres clássicos, consulte a condição da semana.",
      price: null,
      badge: "Quarta-feira",
      code: ""
    }
  ],
  menu: [
    {
      name: "Da Casa",
      description: "Blend bovino 180g, queijo prato, cebola caramelizada, alface e molho da casa.",
      price: 32.9,
      category: "Hambúrgueres",
      image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=80",
      label: "Favorito",
      addons: [
        { name: "Bacon crocante", price: 4 },
        { name: "Queijo extra", price: 3 }
      ]
    },
    {
      name: "Cheddar & Bacon",
      description: "Blend bovino 180g, cheddar cremoso, bacon crocante e maionese defumada.",
      price: 36.9,
      category: "Hambúrgueres",
      image: "https://images.unsplash.com/photo-1553979459-d2229ba7433a?auto=format&fit=crop&w=900&q=80",
      label: "",
      addons: [{ name: "Carne extra", price: 9 }]
    },
    {
      name: "Duplo na Brasa",
      description: "Dois blends de 90g, queijo derretido, picles e molho especial no pão brioche.",
      price: 39.9,
      category: "Hambúrgueres",
      image: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=900&q=80",
      label: "Mais pedido",
      addons: [{ name: "Bacon crocante", price: 4 }]
    },
    {
      name: "Batata da Casa",
      description: "Porção de batatas crocantes com páprica e maionese da casa.",
      price: 18.9,
      category: "Acompanhamentos",
      image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=900&q=80",
      label: "",
      addons: [{ name: "Cheddar e bacon", price: 7 }]
    },
    {
      name: "Anéis de Cebola",
      description: "Empanados e dourados na hora. Pra dividir (ou não).",
      price: 19.9,
      category: "Acompanhamentos",
      image: "https://images.unsplash.com/photo-1639024471283-03518883512d?auto=format&fit=crop&w=900&q=80",
      label: "",
      addons: []
    },
    {
      name: "Milk-shake",
      description: "Cremoso, preparado com sorvete de baunilha. Consulte os sabores.",
      price: 16.9,
      category: "Bebidas",
      image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=900&q=80",
      label: "",
      addons: []
    }
  ],
  reviews: [
    { name: "Cliente demonstrativo", text: "Pão macio, ingredientes frescos e um molho delicioso. Quero voltar!", rating: 5 },
    { name: "Cliente demonstrativo", text: "O combo chegou bem servido e quentinho. Atendimento muito atencioso.", rating: 5 },
    { name: "Cliente demonstrativo", text: "Adorei poder escolher os adicionais. Hambúrguer no ponto e batata crocante.", rating: 5 }
  ],
  privacyText: "Este modelo não recebe pagamentos nem armazena pedidos. Ao continuar pelo WhatsApp, você compartilha os dados da conversa com a hamburgueria. Atualize este aviso conforme as práticas reais do estabelecimento antes de publicar.",
  analyticsMeasurementId: "", // Opcional: ID de medição GA4. Analytics só carrega após consentimento.
  analyticsEvents: true
};
