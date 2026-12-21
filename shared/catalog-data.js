/**
 * Catálogo único — Códex Médicus
 * Los Bundles (como combo-1-2) reutilizan los mismos IDs de archivo
 * sin duplicar ningún .enc en /vault/.
 */
window.CATALOG = {
  currency: "USD",
  products: [
    {
      slug: "volumen-1",
      title: "Volumen I — El Cuerpo",
      subtitle: "Edición de Colección · Ampliada e Ilustrada",
      description: "12 claves anatómicas, 8 crónicas históricas ampliadas, 6 casos clínicos imposibles, 2 bonus exclusivos y examen comentado.",
      priceBase: 7,
      priceBump: 0,
      bumpTitle: "",
      bumpDesc: "",
      cover: "./assets/portada_vol1.jpg",
      landingUrl: "./volumen-1/",
      files: [
        {
          id: "vol1_main",
          tier: "base",
          filename: "Codex-Medicus-Volumen-I-El-Cuerpo.pdf",
          title: "Códex Médicus · Volumen I — El Cuerpo",
          desc: "Edición completa con 12 claves anatómicas, 8 crónicas, 6 casos clínicos, 2 bonus exclusivos, examen comentado y glosario."
        }
      ]
    },
    {
      slug: "volumen-2",
      title: "Volumen II — La Mente",
      subtitle: "Edición de Colección · Ampliada e Ilustrada",
      description: "12 claves neurobiológicas, 10 crónicas de la neurología y psiquiatría, 6 casos clínicos imposibles y 2 bonus exclusivos.",
      priceBase: 7,
      priceBump: 0,
      bumpTitle: "",
      bumpDesc: "",
      cover: "./assets/portada_vol2.jpg",
      landingUrl: "./volumen-2/",
      files: [
        {
          id: "vol2_main",
          tier: "base",
          parts: 2,
          filename: "Codex-Medicus-Volumen-II-La-Mente.pdf",
          title: "Códex Médicus · Volumen II — La Mente",
          desc: "Edición completa con 12 claves neurobiológicas, 10 crónicas, 6 casos clínicos, 2 bonus exclusivos, examen comentado y glosario."
        }
      ]
    },
    {
      slug: "combo-1-2",
      title: "Combo Vol. I + Vol. II",
      subtitle: "El Cuerpo + La Mente · Ahorras $3 USD",
      description: "Llévate las dos Ediciones de Colección ilustradas (El Cuerpo y La Mente) en un solo paquete con descarga individual o en .ZIP.",
      priceBase: 11,
      priceBump: 0,
      bumpTitle: "",
      bumpDesc: "",
      cover: "./assets/portada_vol1.jpg",
      cover2: "./assets/portada_vol2.jpg",
      landingUrl: "./combo-1-2/",
      isBundle: true,
      files: [
        {
          id: "vol1_main",
          tier: "base",
          filename: "Codex-Medicus-Volumen-I-El-Cuerpo.pdf",
          title: "Códex Médicus · Volumen I — El Cuerpo",
          desc: "Edición completa con 12 claves anatómicas, 8 crónicas, 6 casos clínicos, 2 bonus exclusivos y examen comentado."
        },
        {
          id: "vol2_main",
          tier: "base",
          parts: 2,
          filename: "Codex-Medicus-Volumen-II-La-Mente.pdf",
          title: "Códex Médicus · Volumen II — La Mente",
          desc: "Edición completa con 12 claves neurobiológicas, 10 crónicas, 6 casos clínicos, 2 bonus exclusivos y examen comentado."
        }
      ]
    }
  ]
};
