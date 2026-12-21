/**
 * Configuración centralizada de pagos y contacto — Códex Médicus
 * Edita únicamente este archivo para actualizar tus datos bancarios o de contacto.
 */
window.PAYMENT_CONFIG = {
  brand: "Códex Médicus",
  author: "Dr. Stefano Pozzobon",
  siteUrl: "https://stf10000.github.io/codex-medicus",
  whatsapp: "584247482393",
  email: "pediatrastefano@gmail.com",
  methods: [
    {
      id: "banesco",
      label: "Banesco",
      fields: [
        { label: "Banco", value: "Banesco (Cuenta de Ahorros)" },
        { label: "Cuenta", value: "01340030050302125015" },
        { label: "Cédula / CI", value: "17663788" },
        { label: "Teléfono Pago Móvil", value: "04247482393" }
      ],
      note: "Puedes pagar por Pago Móvil o transferencia. Envía los últimos 4 dígitos de la referencia."
    },
    {
      id: "bdv",
      label: "Banco de Venezuela",
      fields: [
        { label: "Banco", value: "Banco de Venezuela (Cuenta Corriente)" },
        { label: "Cuenta", value: "01020441110000339535" },
        { label: "Cédula / CI", value: "17663788" },
        { label: "Teléfono Pago Móvil", value: "04247482393" }
      ],
      note: "Puedes pagar por Pago Móvil o transferencia. Envía los últimos 4 dígitos de la referencia."
    },
    {
      id: "binance",
      label: "Binance Pay",
      fields: [
        { label: "Binance Pay ID", value: "stf10000" },
        { label: "Correo Binance", value: "stefano10000@gmail.com" },
        { label: "Moneda", value: "USDT" }
      ],
      note: "Pago instantáneo sin comisiones. Indica tu usuario o ID de orden."
    },
    {
      id: "paypal",
      label: "PayPal",
      fields: [
        { label: "Enlace PayPal", value: "https://paypal.me/stf10000" },
        { label: "Correo PayPal", value: "stefano10000@gmail.com" }
      ],
      note: "Envía el pago en USD y escribe el correo de tu cuenta PayPal en el formulario."
    }
  ]
};
