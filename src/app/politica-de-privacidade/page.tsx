"use client";

import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CookiePreferencesButton from "@/components/CookiePreferencesButton";
import { business, CLARITY_PROJECT_ID } from "@/lib/site";

const UPDATED_AT = "21 de dezembro de 2026";
const a = business.address;
// Os trechos do Microsoft Clarity só aparecem quando ele está ligado (ID em src/lib/site.ts).
const clarity = Boolean(CLARITY_PROJECT_ID);

function Section({ id, title, children }: { id?: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="mt-10 scroll-mt-28">
      <h2 className="font-serif text-2xl text-taipei-ink mb-3">{title}</h2>
      <div className="space-y-3 text-taipei-ink leading-relaxed">{children}</div>
    </section>
  );
}

export default function PoliticaDePrivacidadePage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-white">
        <article className="container mx-auto max-w-3xl px-4 py-16">
          <h1 className="font-serif text-4xl md:text-5xl text-taipei-ink">Política de Privacidade</h1>
          <p className="mt-3 text-sm text-taipei-ink">Atualizada em {UPDATED_AT}</p>
          <p className="mt-6 text-lg text-taipei-ink leading-relaxed">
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
              <strong>Navegação:</strong> páginas visitadas, cliques em botões (como WhatsApp, reserva e
              &ldquo;como chegar&rdquo;), tipo de aparelho e navegador, cidade aproximada e a origem da visita. Esses
              dados são usados em estatísticas do site. Veja a seção de cookies.
            </p>
            {clarity && (
              <p>
                <strong>Uso das páginas:</strong> como as pessoas rolam, clicam e se movem pelas páginas, em mapas de
                calor e gravações anônimas da navegação. Textos digitados nos formulários não são gravados.
              </p>
            )}
          </Section>

          <Section title="3. Para que usamos os dados">
            <ul className="list-disc pl-6 space-y-2">
              <li>Responder ao seu contato e organizar reservas e eventos.</li>
              <li>Entender como o site é usado e melhorá-lo, com estatísticas (Google Analytics).</li>
              {clarity && (
                <li>
                  Ver quais partes das páginas são lidas e clicadas, para melhorar o site (Microsoft Clarity),
                  enquanto você não recusar.
                </li>
              )}
              <li>
                Mostrar anúncios do {business.name} a quem já visitou o site (remarketing): no Instagram e no
                Facebook, enquanto você não recusar; no Google, só se você aceitar.
              </li>
            </ul>
          </Section>

          <Section title="4. Base legal">
            <p>
              Para responder ao seu contato, usamos os dados para atender ao seu pedido (procedimentos preliminares a
              um contrato, art. 7º, V, da LGPD). Para as estatísticas do site
              {clarity ? ", para os mapas de calor (Microsoft Clarity)" : ""} e para a publicidade no Instagram e no
              Facebook (Meta Pixel), usamos o nosso legítimo interesse em saber como o site é usado e em divulgar o café
              a quem já o visitou (art. 7º, IX); você pode se opor a qualquer momento (art. 18, § 2º), em
              &ldquo;Recusar opcionais&rdquo; no aviso de cookies ou pelo e-mail da seção 10. Para os anúncios no
              Google, usamos o seu consentimento (art. 7º, I), que pode ser retirado a qualquer momento.
            </p>
          </Section>

          <Section title="5. Com quem compartilhamos">
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <strong>Google</strong> (Google Analytics e, se houver campanha, Google Ads): estatísticas do site e,
                só com o seu consentimento, anúncios.
              </li>
              <li>
                <strong>Meta</strong> (Meta Pixel, Instagram, Facebook e WhatsApp): páginas visitadas e cliques em
                botões, para anúncios, enquanto você não recusar; e as conversas que você iniciar pelo WhatsApp.
              </li>
              {clarity && (
                <li>
                  <strong>Microsoft</strong> (Microsoft Clarity): mapas de calor e gravações anônimas da navegação,
                  enquanto você não recusar.
                </li>
              )}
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
              O site usa o Google Analytics para estatísticas
              {clarity ? ", o Microsoft Clarity para mapas de calor" : ""} e o Meta Pixel para publicidade, ativos desde
              a sua entrada no site. Os cookies de anúncios do Google só são ativados depois que você clica em
              &ldquo;Aceitar&rdquo; no aviso de cookies. Se clicar em &ldquo;Recusar opcionais&rdquo;, o Pixel do Meta
              {clarity ? " e o Clarity são desligados" : " é desligado"}, os cookies opcionais são apagados e o site
              funciona normalmente. O Google Analytics continua medindo as visitas.
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <strong>Google Analytics</strong> (cookies <code>_ga</code>): medir visitas e cliques. Para não ser medido, você pode usar o complemento de desativação do Google Analytics para o navegador ou pedir pelo e-mail da seção 10.
              </li>
              <li>
                <strong>Meta Pixel</strong> (cookies <code>_fbp</code>, <code>_fbc</code>): medir visitas vindas de
                anúncios e mostrar anúncios a quem já visitou o site; ativo até você recusar.
              </li>
              <li>
                <strong>Anúncios do Google</strong> (cookies <code>_gcl_*</code>): a mesma finalidade, só com o seu
                aceite.
              </li>
              {clarity && (
                <li>
                  <strong>Microsoft Clarity</strong> (cookies <code>_clck</code>, <code>_clsk</code>): mapas de calor e
                  gravações anônimas da navegação, com os textos dos formulários mascarados; ativo até você recusar.
                </li>
              )}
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
