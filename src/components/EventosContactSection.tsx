"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, CheckCircle, MapPin, Phone, Mail, Clock, Navigation } from "lucide-react";
import TrackingLink from "@/components/TrackingLink";
import { useFormTracking } from "@/hooks/useFormTracking";
import { business } from "@/lib/site";
import Ornamento from "@/components/Ornamento";

interface EventosContactSectionProps {
  title?: string;
  subtitle?: string;
  formTitle?: string;
  formType?: 'eventos' | 'reserva';
  pageName?: string;
}

function EventosContactForm({ formType = 'eventos', formTitle = "Solicite um Orçamento", pageName = "Eventos" }: { formType?: 'eventos' | 'reserva', formTitle?: string, pageName?: string }) {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [whatsappUrl, setWhatsappUrl] = useState("");

  // Hook de tracking para o formulário de eventos
  const { onFormStart, onFormSubmit } = useFormTracking({
    formType: formType,
    formName: `Formulário de ${formType === 'eventos' ? 'Eventos' : 'Reserva'} - ${pageName}`,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const msg = `Olá! Me chamo *${form.name}*.\n📧 E-mail: ${form.email}${form.phone ? `\n📱 Telefone: ${form.phone}` : ""}\n\n*Solicitação de Orçamento - ${pageName}*\n\n${form.message}`;
    const url = `https://wa.me/5548985008964?text=${encodeURIComponent(msg)}`;

    // Abre o WhatsApp já no clique. Aberto depois de esperar o e-mail (como era antes), alguns
    // navegadores, como o Safari do iPhone, bloqueavam a janela e o contato se perdia.
    window.open(url, "_blank", "noopener");
    setWhatsappUrl(url);
    setSubmitted(true);
    onFormSubmit();

    // Cópia por e-mail em segundo plano (Resend). O contato não depende dela: só funciona com
    // RESEND_API_KEY configurada na Vercel.
    fetch("/api/send-email", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
      keepalive: true,
    }).catch((error) => console.error("Erro ao enviar e-mail de eventos:", error));
  };

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center justify-center py-16 gap-4 text-center"
      >
        <CheckCircle className="text-taipei-red" size={56} />
        <p className="text-2xl font-serif text-taipei-red">Quase lá!</p>
        <p className="max-w-sm text-taipei-ink">
          Abrimos o WhatsApp com a sua mensagem pronta. É só tocar em enviar para falar com a gente.
        </p>
        <TrackingLink
          href={whatsappUrl}
          trackingType="whatsapp"
          ctaName="whatsapp_form_eventos_reabrir"
          target="_blank"
          className="mt-2 inline-flex items-center gap-2 rounded-xl bg-taipei-red px-6 py-3 font-semibold text-white transition-colors hover:bg-taipei-espresso"
        >
          <Send size={18} />
          Abrir o WhatsApp de novo
        </TrackingLink>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} onFocus={onFormStart} data-clarity-mask="True" className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <div className="flex flex-col gap-1">
        <label htmlFor="evt-name" className="text-sm font-medium text-taipei-ink">
          Nome <span className="text-taipei-red">*</span>
        </label>
        <input
          id="evt-name"
          name="name"
          type="text"
          required
          value={form.name}
          onChange={handleChange}
          placeholder="Seu nome"
          className="border border-taipei-beige rounded-xl px-4 py-3 text-taipei-ink placeholder:text-taipei-ink/50 focus:outline-none focus:border-taipei-red focus:ring-2 focus:ring-taipei-red/15 transition-colors bg-white"
        />
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor="evt-email" className="text-sm font-medium text-taipei-ink">
          E-mail <span className="text-taipei-red">*</span>
        </label>
        <input
          id="evt-email"
          name="email"
          type="email"
          required
          value={form.email}
          onChange={handleChange}
          placeholder="seu@email.com"
          className="border border-taipei-beige rounded-xl px-4 py-3 text-taipei-ink placeholder:text-taipei-ink/50 focus:outline-none focus:border-taipei-red focus:ring-2 focus:ring-taipei-red/15 transition-colors bg-white"
        />
      </div>

      <div className="flex flex-col gap-1 sm:col-span-2">
        <label htmlFor="evt-phone" className="text-sm font-medium text-taipei-ink">
          Telefone / WhatsApp
        </label>
        <input
          id="evt-phone"
          name="phone"
          type="tel"
          value={form.phone}
          onChange={handleChange}
          placeholder="(48) 99999-9999"
          className="border border-taipei-beige rounded-xl px-4 py-3 text-taipei-ink placeholder:text-taipei-ink/50 focus:outline-none focus:border-taipei-red focus:ring-2 focus:ring-taipei-red/15 transition-colors bg-white"
        />
      </div>

      <div className="flex flex-col gap-1 sm:col-span-2">
        <label htmlFor="evt-message" className="text-sm font-medium text-taipei-ink">
          Mensagem <span className="text-taipei-red">*</span>
        </label>
        <textarea
          id="evt-message"
          name="message"
          required
          rows={4}
          value={form.message}
          onChange={handleChange}
          placeholder="Conte-nos sobre seu evento: data, número de pessoas, tipo de celebração..."
          className="border border-taipei-beige rounded-xl px-4 py-3 text-taipei-ink placeholder:text-taipei-ink/50 focus:outline-none focus:border-taipei-red focus:ring-2 focus:ring-taipei-red/15 transition-colors bg-white resize-none"
        />
      </div>

      <div className="sm:col-span-2">
        <motion.button
          type="submit"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="w-full inline-flex items-center justify-center gap-2 bg-taipei-red text-white px-8 py-4 rounded-xl hover:bg-taipei-brown transition-all hover:shadow-lg font-semibold disabled:opacity-60"
        >
          <Send size={18} />
          Solicitar Orçamento pelo WhatsApp
        </motion.button>
      </div>
    </form>
  );
}

function LocationCard() {
  const mapsUrl = business.mapsUrl;
  const directionsUrl = business.rotaUrl;

  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-taipei-beige/40 flex flex-col h-full">
      {/* Header info */}
      <div className="p-6">
        <div className="flex items-center gap-2 mb-4">
          <MapPin size={20} className="text-taipei-red" />
          <p className="text-taipei-red font-serif text-xl font-semibold">Localização</p>
        </div>
        <div className="text-taipei-ink text-sm space-y-1 leading-relaxed">
          <p>Estrada Haroldo Soares Glavan, 3010</p>
          <p>Cacupé, Florianópolis - SC</p>
          <p>CEP 88050-005</p>
        </div>

        {/* Info row */}
        {/* No celular, lista (ícone ao lado do texto); a partir de tablets, 3 colunas */}
        <div className="mt-5 grid grid-cols-1 gap-2 text-sm text-taipei-ink sm:grid-cols-3 sm:gap-3">
          <TrackingLink
            href="tel:+5548985008964"
            trackingType="ligar"
            ctaName="telefone_eventos_section"
            clickLocation="Eventos Section"
            className="flex items-center gap-3 rounded-lg bg-taipei-cream px-4 py-3 sm:flex-col sm:justify-center sm:gap-1 sm:p-3 sm:text-center transition-colors hover:bg-taipei-beige/40"
          >
            <Phone size={18} className="shrink-0 text-taipei-red" />
            <span className="whitespace-nowrap font-medium">(48) 98500-8964</span>
          </TrackingLink>
          <div className="flex items-center gap-3 rounded-lg bg-taipei-cream px-4 py-3 sm:flex-col sm:justify-center sm:gap-1 sm:p-3 sm:text-center">
            <Clock size={18} className="shrink-0 text-taipei-red" />
            <span className="flex flex-col leading-tight sm:items-center">
              <span className="font-medium">Ter. a dom.</span>
              <span className="text-xs">Seg. fechado</span>
            </span>
          </div>
          <a
            href="mailto:contato@taipeicoffeehouse.com.br"
            className="flex items-center gap-3 rounded-lg bg-taipei-cream px-4 py-3 sm:flex-col sm:justify-center sm:gap-1 sm:p-3 sm:text-center transition-colors hover:bg-taipei-beige/40"
          >
            <Mail size={18} className="shrink-0 text-taipei-red" />
            <span className="flex flex-col leading-tight sm:items-center">
              <span className="font-medium">E-mail</span>
              <span className="text-xs">Escreva pra gente</span>
            </span>
          </a>
        </div>
      </div>

      {/* Map embed */}
      <div className="flex-1 min-h-64 lg:min-h-48">
        <iframe
          src="https://www.google.com/maps?q=Taipei+Coffee+House,+Estrada+Haroldo+Soares+Glavan,+3010,+Cacup%C3%A9,+Florian%C3%B3polis&z=15&output=embed"
          width="100%"
          height="100%"
          style={{ border: 0, display: "block" }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Localização Taipei Coffee House"
        />
      </div>

      {/* Buttons */}
      <div className="p-4 flex flex-col gap-3">
        <TrackingLink
          href={mapsUrl}
          trackingType="como_chegar"
          ctaName="maps_eventos_section"
          clickLocation="Eventos Section"
          target="_blank"
          className="flex items-center justify-center gap-2 bg-taipei-red hover:bg-taipei-brown text-white font-semibold py-3 rounded-xl transition-colors"
        >
          <MapPin size={18} />
          Ver Localização no Google Maps
        </TrackingLink>
        <TrackingLink
          href={directionsUrl}
          trackingType="como_chegar"
          ctaName="directions_eventos_section"
          clickLocation="Eventos Section"
          target="_blank"
          className="flex items-center justify-center gap-2 bg-taipei-cream hover:bg-taipei-beige/50 text-taipei-ink font-semibold py-3 rounded-xl transition-colors border border-taipei-beige"
        >
          <Navigation size={18} />
          Rotas de Como Chegar
        </TrackingLink>
      </div>
    </div>
  );
}

export default function EventosContactSection({ 
  title = "Fale Conosco",
  subtitle = "Solicite um orçamento personalizado para o seu evento",
  formTitle = "Solicite um Orçamento",
  formType = 'eventos',
  pageName = "Eventos"
}: EventosContactSectionProps) {
  return (
    <section id="contato-eventos" className="py-16 md:py-24 px-4 bg-taipei-cream">
      <div className="container mx-auto max-w-7xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p className="sobretitulo text-taipei-red mb-3">Orçamento</p>
          <h2 className="text-4xl md:text-5xl font-serif text-taipei-red mb-4">
            {title}
          </h2>
          <Ornamento className="mb-4" />
          <p className="text-taipei-ink text-lg">
            {subtitle}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-stretch">
          {/* Formulário */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-2xl p-8 border border-taipei-beige/40 shadow-sm flex flex-col"
          >
            <p className="text-2xl font-serif text-taipei-red mb-6 font-semibold">{formTitle}</p>
            <div className="flex-1">
              <EventosContactForm formType={formType} formTitle={formTitle} pageName={pageName} />
            </div>
          </motion.div>

          {/* Location Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex flex-col"
          >
            <LocationCard />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
