/**
 * Catálogo único — Códex Médicus
 * Soporta niveles "base" y "bump" (Order Bump opcional) y Bundles dinámicos
 * reutilizando los mismos IDs de archivo sin duplicar .enc en /vault/.
 */
window.CATALOG = {
  currency: "USD",
  products: [
    {
      slug: "volumen-1",
      title: "Volumen I — El Cuerpo",
      subtitle: "Edición de Colección · Ampliada e Ilustrada",
      description: "Historia médica, anatomía extraordinaria y casos clínicos reales en un formato ilustrado de colección sobre pergamino claro.",
      priceBase: 7,
      priceBump: 3,
      bumpTitle: "Extra opcional: Lámina de Colección del Atlas",
      bumpDesc: "Añade la versión imprimible en alta resolución para enmarcar o consultar.",
      landingUrl: "./volumen-1/",
      files: [
        {
          id: "vol1_main",
          tier: "base",
          filename: "Codex-Medicus-Volumen-I-El-Cuerpo.pdf",
          title: "Códex Médicus · Volumen I — El Cuerpo",
          desc: "Edición completa con 12 claves anatómicas, 8 crónicas, 6 casos clínicos, 2 bonus exclusivos, examen comentado y glosario."
        },
        {
          id: "vol1_bump_lamina",
          tier: "bump",
          filename: "Codex-Medicus-Lamina-Portada-Premium.pdf",
          title: "Lámina Premium · Volumen I",
          desc: "Ilustración de colección en alta resolución lista para imprimir y enmarcar."
        }
      ]
    }
  ]
};
