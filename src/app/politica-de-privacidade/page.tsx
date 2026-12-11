"use client";

import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CookiePreferencesButton from "@/components/CookiePreferencesButton";
import { business } from "@/lib/site";

const UPDATED_AT = "11 de dezembro de 2026";
const a = business.address;

function Section({ id, title, children }: { id?: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="mt-10 scroll-mt-28">
      <h2 className="font-serif text-2xl text-taipei-brown mb-3">{title}</h2>
      <div className="space-y-3 text-taipei-brown/85 leading-relaxed">{children}</div>
    </section>
  );
}

export default function PoliticaDePrivacidadePage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-white">
        <article className="container mx-auto max-w-3xl px-4 py-16">
          <h1 className="font-serif text-4xl md:text-5xl text-taipei-brown">Política de Privacidade</h1>
          <p className="mt-3 text-sm text-taipei-brown/70">Atualizada em {UPDATED_AT}</p>
          <p className="mt-6 text-lg text-taipei-brown/85 leading-relaxed">
            Esta política explica quais dados pessoais o {business.name} coleta por meio deste site, para quê, com
            quem os compartilha e quais são os seus direitos, conforme a Lei Geral de Proteção de Dados (Lei nº
            13.709/2018, LGPD).
          </p>

          <Section title="1. Quem é o responsável pelos dados">
            <p>
              {business.name}, {a.streetAddress} - {a.neighborhood}, {a.addressLocality} - {a.addressRegion},{" "}
              {a.postalCode}. Contato:{" "}
              <a href={`mailto:${business.email}`} className="underline text-taipei-red">
                {business.email}
              </a>
              .
            </p>
          </Section>

          <Section title="2. Quais dados coletamos">
            <p>
              <strong>Formulários de contato e de eventos:</strong> nome, e-mail, telefone e a mensagem que você
              escrever.
            </p>
            <p>
              <strong>WhatsApp:</strong> ao clicar em um botão de WhatsApp, a conversa acontece no aplicativo do
              WhatsApp, com os dados que você decidir enviar.
            </p>
            <p>
              <strong>Navegação, só se você aceitar os cookies:</strong> páginas visitadas, cliques em botões (como
              WhatsApp, reserva e &ldquo;como chegar&rdquo;), tipo de aparelho e navegador, cidade aproximada e a origem
              da visita. Veja a seção de cookies.
            </p>
          </Section>

          <Section title="3. Para que usamos os dados">
            <ul className="list-disc pl-6 space-y-2">
              <li>Responder ao seu contato e organizar reservas e eventos.</li>
              <li>Entender como o site é usado e melhorá-lo (Google Analytics).</li>
              <li>
                Mostrar anúncios do {business.name} no Instagram, no Facebook e no Google a quem já visitou o site
                (remarketing), apenas com o seu consentimento.
              </li>
            </ul>
          </Section>

          <Section title="4. Base legal">
            <p>
              Para responder ao seu contato, usamos os dados para atender ao seu pedido (procedimentos preliminares a
              um contrato, art. 7º, V, da LGPD). Para medição e publicidade, usamos o seu consentimento (art. 7º, I),
              que pode ser retirado a qualquer momento.
            </p>
          </Section>

          <Section title="5. Com quem compartilhamos">
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <strong>Google</strong> (Google Analytics e, se houver campanha, Google Ads): medição e anúncios, só
                com consentimento.
              </li>
              <li>
                <strong>Meta</strong> (Meta Pixel, Instagram, Facebook e WhatsApp): anúncios, só com consentimento, e
                as conversas que você iniciar pelo WhatsApp.
              </li>
              <li>
                <strong>Resend</strong>: serviço que entrega ao nosso e-mail as mensagens enviadas pelos formulários.
              </li>
              <li>O provedor de hospedagem do site, que processa as visitas para que o site funcione.</li>
            </ul>
            <p>Não vendemos dados pessoais.</p>
          </Section>

          <Section title="6. Transferência internacional">
            <p>
              Alguns desses serviços guardam dados em servidores fora do Brasil, sob as garantias previstas em seus
              próprios termos e na LGPD.
            </p>
          </Section>

          <Section title="7. Por quanto tempo guardamos">
            <p>
              Mensagens dos formulários: pelo tempo necessário para responder e acompanhar o pedido, ou enquanto houver
              obrigação legal. Dados de navegação: pelo prazo de retenção configurado no Google Analytics e no Meta.
            </p>
          </Section>

          <Section id="cookies" title="8. Cookies">
            <p>
              O site só ativa cookies de medição e de publicidade depois que você clica em &ldquo;Aceitar&rdquo; no aviso
              de cookies. Se recusar, o site funciona normalmente, sem essas ferramentas.
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <strong>Google Analytics</strong> (cookies <code>_ga</code>): medir visitas e cliques.
              </li>
              <li>
                <strong>Meta Pixel</strong> (cookies <code>_fbp</code> e <code>_fbc</code>): medir visitas vindas de
                anúncios e mostrar anúncios a quem já visitou o site.
              </li>
              <li>
                <strong>Armazenamento local</strong> (<code>taipei-consent</code>): guarda a sua escolha no aviso de
                cookies, para não perguntar de novo.
              </li>
            </ul>
            <p>
              Para mudar a escolha a qualquer momento:{" "}
              <CookiePreferencesButton className="underline text-taipei-red" />.
            </p>
          </Section>

          <Section title="9. Seus direitos">
            <p>
              Você pode pedir a confirmação de que tratamos seus dados, o acesso, a correção, a anonimização ou a
              eliminação, a portabilidade, informações sobre compartilhamento e a revogação do consentimento (art. 18
              da LGPD). Também pode reclamar à Autoridade Nacional de Proteção de Dados (ANPD).
            </p>
          </Section>

          <Section title="10. Como falar com a gente">
            <p>
              Pedidos sobre privacidade:{" "}
              <a href={`mailto:${business.email}`} className="underline text-taipei-red">
                {business.email}
              </a>
              .
            </p>
          </Section>

          <Section title="11. Alterações">
            <p>
              Esta política pode mudar quando o site ou as ferramentas mudarem. A data no topo mostra a última versão.
            </p>
          </Section>

          <p className="mt-12">
            <Link href="/" className="text-taipei-red underline">
              Voltar para a página inicial
            </Link>
          </p>
        </article>
      </main>
      <Footer />
    </>
  );
}
