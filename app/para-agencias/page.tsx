import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

/**
 * Página para agências de marketing (parceria white label, pedido do Caique em 2026-12-01). Preços "a partir de" e
 * negociáveis; prazos dependem do escopo. O link desta página vai na abordagem às agências.
 */
const siteUrl = "https://www.webprumo.com.br";
const path = "/para-agencias";

export const metadata: Metadata = {
  title: "Desenvolvimento white label para agências",
  description:
    "Sua agência vende o site, a Web Prumo desenvolve com a sua marca: landing pages, sites, e-commerce e sistemas web, com prazo curto e preço de parceiro.",
  alternates: { canonical: `${siteUrl}${path}` },
  openGraph: {
    title: "Desenvolvimento white label para agências | Web Prumo",
    description: "Sua agência vende, a Web Prumo desenvolve com a sua marca. Landing pages, sites, e-commerce e sistemas.",
    url: `${siteUrl}${path}`,
  },
};

const wa = (text: string) => "https://wa.me/5511966331995?text=" + encodeURIComponent(text);
const WA = wa("Olá, Caique! Sou de uma agência e quero conversar sobre a parceria de desenvolvimento white label.");

const SERVICES = [
  { title: "Landing pages", text: "Páginas de campanha e de captação, rápidas e prontas para tráfego pago.", price: "a partir de R$ 500", time: "1 a 3 dias úteis" },
  { title: "Sites institucionais", text: "Site completo da empresa do seu cliente, com várias páginas, blog e SEO técnico.", price: "a partir de R$ 1.200", time: "5 a 7 dias úteis" },
  { title: "E-commerce", text: "Loja virtual com catálogo, carrinho, pagamento e frete integrados.", price: "a partir de R$ 2.500", time: "cerca de 1 semana" },
  { title: "Sistemas e integrações", text: "Áreas de cliente, painéis, agendamento, automações, APIs e integrações com CRM e WhatsApp.", price: "sob orçamento", time: "conforme o escopo" },
  { title: "Manutenção mensal", text: "Ajustes, atualizações, hospedagem e suporte técnico para os sites da sua carteira.", price: "a partir de R$ 90/mês por site", time: "contínuo" },
];

const PORTFOLIO = [
  { slug: "nexo", title: "Landing page de SaaS", tags: "3D interativo · bento animado · preços com alternância", desc: "Página escura com núcleo 3D, recursos em bento com brilho que segue o mouse e planos mensal/anual." },
  { slug: "vertebra", title: "Site institucional de clínica", tags: "Agendamento online · animações na rolagem", desc: "Site claro e premium com agendamento interativo (especialidade, dia e horário) e jornada do paciente." },
  { slug: "argila", title: "E-commerce", tags: "Produto em 3D · sacola · frete grátis", desc: "Loja com vaso em 3D que troca de esmalte ao vivo, grade de produtos e sacola lateral com quantidades." },
];

const HOW = [
  { n: "01", title: "Você vende", text: "Fecha o projeto com o seu cliente, no seu preço e com a sua marca. A Web Prumo não aparece." },
  { n: "02", title: "Me passa o briefing", text: "Layout no Figma, referência ou só a ideia. Eu tiro as dúvidas com você, não com o cliente." },
  { n: "03", title: "Eu desenvolvo", text: "Código próprio, rápido e responsivo, com prévia online para você aprovar antes de mostrar ao cliente." },
  { n: "04", title: "Você entrega", text: "Publicação no domínio do cliente e ajustes até a aprovação. Manutenção depois, se a agência quiser." },
];

const WHY = [
  "Sigilo: nada de assinatura, crédito ou contato direto com o seu cliente",
  "Prazo curto: landing page em poucos dias",
  "Preço de parceiro, negociável por volume e recorrência",
  "Sites rápidos, responsivos e com SEO técnico (Next.js e React)",
  "Prévia online a cada etapa, para você aprovar antes do cliente",
  "Um único contato para tirar dúvidas, direto pelo WhatsApp",
];

export default function Page() {
  return (
    <main className="mx-auto max-w-5xl px-5 py-20 md:px-8 md:py-28">
      <p className="text-xs font-semibold uppercase tracking-[0.28em] text-coral">Para agências</p>
      <h1 className="display mt-4 max-w-3xl text-[clamp(2.4rem,6vw,4.2rem)]">Sua agência vende o site. Eu desenvolvo com a sua marca.</h1>
      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-soft">
        Desenvolvimento white label de landing pages, sites, e-commerce e sistemas web para agências de marketing. Você mantém o
        relacionamento com o cliente e a margem; eu cuido do código, do prazo e da publicação.
      </p>
      <div className="mt-10 flex flex-wrap gap-4">
        <a className="wa-btn" href={WA} target="_blank" rel="noopener noreferrer">
          Conversar sobre parceria
        </a>
        <a href="#servicos" className="inline-flex items-center text-sm font-semibold uppercase tracking-[0.18em] text-ink-soft hover:text-ink">
          Ver serviços e valores
        </a>
      </div>

      <section className="mt-20 border-t border-line pt-10" aria-labelledby="portfolio">
        <h2 id="portfolio" className="display text-[clamp(1.7rem,3.6vw,2.4rem)]">
          Portfólio de vitrine
        </h2>
        <p className="mt-3 max-w-2xl text-ink-soft">
          Projetos de demonstração com empresas fictícias, para você ver o nível de acabamento, animação e 3D que entrego. Abra e teste
          no celular.
        </p>
        <ul className="mt-8 grid gap-6 md:grid-cols-3">
          {PORTFOLIO.map((p) => (
            <li key={p.slug}>
              <a
                href={`https://prumo-demos.vercel.app/vitrine/${p.slug}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group block overflow-hidden rounded-2xl border border-line bg-bg-deep/50 transition hover:-translate-y-1 hover:shadow-xl"
              >
                <span className="relative block aspect-[16/10] overflow-hidden">
                  <Image src={`/portfolio/${p.slug}.jpg`} alt={`Prévia: ${p.title}`} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover object-top transition duration-700 group-hover:scale-105" />
                </span>
                <span className="block p-5">
                  <span className="text-xs font-semibold uppercase tracking-[0.18em] text-coral">{p.tags}</span>
                  <span className="mt-2 block text-lg font-semibold">{p.title}</span>
                  <span className="mt-1 block text-[0.95rem] leading-relaxed text-ink-soft">{p.desc}</span>
                  <span className="mt-3 inline-block text-sm font-semibold text-ink underline-offset-4 group-hover:underline">Abrir projeto ↗</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-20 border-t border-line pt-10" aria-labelledby="como">
        <h2 id="como" className="display text-[clamp(1.7rem,3.6vw,2.4rem)]">
          Como funciona
        </h2>
        <ol className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {HOW.map((h) => (
            <li key={h.n} className="rounded-2xl border border-line bg-bg-deep/50 p-5">
              <span className="text-sm font-semibold text-coral">{h.n}</span>
              <h3 className="mt-2 text-lg font-semibold">{h.title}</h3>
              <p className="mt-2 text-[0.95rem] leading-relaxed text-ink-soft">{h.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="servicos" className="mt-20 border-t border-line pt-10" aria-labelledby="serv">
        <h2 id="serv" className="display text-[clamp(1.7rem,3.6vw,2.4rem)]">
          Serviços e valores para parceiros
        </h2>
        <p className="mt-3 max-w-2xl text-ink-soft">
          Valores de referência para a agência; tudo é negociável conforme escopo, volume e recorrência. O preço final ao seu cliente é
          você quem define.
        </p>
        <ul className="mt-8 divide-y divide-line border-y border-line">
          {SERVICES.map((s) => (
            <li key={s.title} className="grid gap-2 py-5 md:grid-cols-[1.1fr_1.6fr_1fr] md:items-baseline md:gap-6">
              <h3 className="text-lg font-semibold">{s.title}</h3>
              <p className="text-[0.95rem] leading-relaxed text-ink-soft">{s.text}</p>
              <p className="text-[0.95rem] md:text-right">
                <strong className="text-ink">{s.price}</strong>
                <span className="block text-sm text-ink-soft">{s.time}</span>
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-20 border-t border-line pt-10" aria-labelledby="pq">
        <h2 id="pq" className="display text-[clamp(1.7rem,3.6vw,2.4rem)]">
          Por que terceirizar com a Web Prumo
        </h2>
        <ul className="mt-8 grid gap-3 sm:grid-cols-2">
          {WHY.map((w) => (
            <li key={w} className="flex gap-3 border-t border-line pt-3 text-[0.98rem] leading-relaxed text-ink-soft">
              <span className="text-coral" aria-hidden>
                ✓
              </span>
              {w}
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-20 rounded-3xl bg-ink p-8 text-bg md:p-12">
        <h2 className="display text-[clamp(1.7rem,3.6vw,2.6rem)]">Tem um projeto na mesa agora?</h2>
        <p className="mt-4 max-w-xl text-bg/80">
          Me mande o briefing pelo WhatsApp que eu te devolvo prazo e valor no mesmo dia. Sem contrato de exclusividade, sem mínimo de
          projetos.
        </p>
        <a className="wa-btn mt-8 inline-flex" href={wa("Olá, Caique! Sou de uma agência e tenho um projeto para orçar.")} target="_blank" rel="noopener noreferrer">
          Enviar briefing
        </a>
      </section>

      <p className="mt-12 text-sm text-ink-soft">
        Também atendo empresas diretamente: veja <Link href="/criacao-de-sites" className="text-coral underline-offset-2 hover:underline">criação de sites</Link> e{" "}
        <Link href="/sistemas-web" className="text-coral underline-offset-2 hover:underline">sistemas web</Link>.
      </p>
    </main>
  );
}
