import Image from 'next/image';
import { MediaCard } from '@/components/MediaCard';
import { contact, designItems, makeupItems, profile, videoItems, type MediaItem } from '@/data/portfolio';
import { contactLinks } from '@/lib/contact';

const strengths = [
  {
    title: 'Design estratégico',
    text: 'Cada peça começa pela mensagem: o que precisa ser visto primeiro e o que a pessoa deve fazer depois.',
  },
  {
    title: 'Identidade consistente',
    text: 'Cores, tipografia e tom iguais em todos os posts, para a marca ser reconhecida antes do logotipo.',
  },
  {
    title: 'Cor e proporção',
    text: 'O cuidado com harmonia e detalhe que a maquiagem exige, aplicado à composição de cada arte.',
  },
];

const heading = 'font-display text-[clamp(1.5rem,8.4vw,2.25rem)] leading-[1.05] sm:text-5xl lg:text-6xl';
const section = 'mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28';

function Caption({ item }: { item: MediaItem }) {
  return (
    <figcaption className="mt-3">
      <p className="font-semibold">{item.title}</p>
      <p className="mt-0.5 text-sm text-ink/70">{item.description}</p>
    </figcaption>
  );
}

export default function Page() {
  const links = contactLinks(contact);
  const whatsapp = links.find((link) => link.kind === 'whatsapp');
  const [featured, ...otherDesigns] = designItems;

  return (
    <>
      <header className="relative overflow-hidden bg-pink lg:h-[min(100svh,58rem)] lg:min-h-[40rem]">
        <div className="relative aspect-[4/5] max-h-[70svh] w-full lg:absolute lg:inset-y-0 lg:right-0 lg:aspect-auto lg:h-full lg:max-h-none lg:w-[42%]">
          <Image
            src="/portfolio/retratos/capa.jpg"
            alt="Retrato de Maria Clara Pellegrini segurando pincéis cor-de-rosa diante do rosto"
            fill
            preload
            sizes="(min-width: 1024px) 42vw, 100vw"
            className="object-cover object-top"
          />
        </div>

        {/* A palavra tem 9,95em de largura em Syne: o cálculo faz ela ocupar a tela de margem a margem. */}
        <p
          aria-hidden="true"
          className="relative -mt-[0.62em] px-5 font-display text-[calc((100vw-2.5rem)/9.95)] leading-none whitespace-nowrap text-white uppercase select-none sm:px-8 sm:text-[calc((100vw-4rem)/9.95)] lg:absolute lg:bottom-8 lg:left-0 lg:mt-0"
        >
          Port<span className="text-outline">folio</span>
        </p>

        <div className="relative px-5 pt-8 pb-14 sm:px-8 lg:max-w-[56%] lg:pt-20 lg:pb-0">
          <h1 className="font-display text-[clamp(1.5rem,8.4vw,2.25rem)] leading-[1.02] text-white sm:text-5xl lg:text-[4.6vw]">{profile.name}</h1>
          <p className="mt-4 text-lg font-semibold">{profile.role}</p>
          <p className="mt-3 max-w-[42ch] text-lg leading-relaxed font-medium lg:text-xl lg:leading-relaxed">{profile.tagline}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#design" className="bg-ink px-6 py-3.5 font-semibold text-white transition-colors hover:bg-white hover:text-ink">
              Ver projetos
            </a>
            {whatsapp && (
              <a href={whatsapp.href} className="border-2 border-ink px-6 py-3 font-semibold transition-colors hover:bg-ink hover:text-white">
                Falar no WhatsApp
              </a>
            )}
          </div>
        </div>
      </header>

      <main>
        <section className={`${section} grid items-center gap-12 lg:grid-cols-[1fr_24rem] lg:gap-20`}>
          <div>
            <h2 className={heading}>Design gráfico com olhar treinado para cor, luz e proporção.</h2>
            <div className="mt-8 max-w-[60ch] space-y-4 text-lg leading-relaxed">
              <p>
                Maria Clara tem formação técnica em design gráfico e comunicação visual. Cria posts e vídeos para redes
                sociais, da ideia à arte final.
              </p>
              <p>
                Também é maquiadora, e isso aparece no design: na escolha da paleta, no equilíbrio da composição e na
                atenção ao detalhe.
              </p>
            </div>
          </div>
          <div className="relative mr-4 mb-4 max-w-sm">
            <div className="hatch absolute inset-0 translate-4 text-pink" aria-hidden="true" />
            <Image
              src="/portfolio/retratos/sobre.jpg"
              alt="Maria Clara de perfil, aplicando batom"
              width={864}
              height={1296}
              sizes="(min-width: 640px) 24rem, 90vw"
              className="relative h-auto w-full"
            />
          </div>
        </section>

        <section id="design" className="scroll-mt-4 bg-ink text-white">
          <div className={section}>
            <h2 className={heading}>Design para redes sociais</h2>
            {/* A coluna menor é calculada para as duas artes empilhadas terem a altura da maior. */}
            <div className="mt-12 grid gap-6 md:grid-cols-[1fr_calc((100%-2.7rem)/3)]">
              <MediaCard item={featured} sizes="(min-width: 768px) 66vw, 100vw" />
              <div className="grid grid-cols-2 gap-6 md:grid-cols-1">
                {otherDesigns.map((item) => (
                  <MediaCard key={item.id} item={item} sizes="(min-width: 768px) 33vw, 50vw" />
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="videos" className={section}>
          <h2 className={heading}>Vídeos e reels</h2>
          <div className="mt-12 grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-4">
            {videoItems.map((item) => (
              <figure key={item.id}>
                <MediaCard item={item} sizes="(min-width: 768px) 25vw, 50vw" />
                <Caption item={item} />
              </figure>
            ))}
          </div>
        </section>

        <section id="maquiagem" className="bg-blush">
          <div className={section}>
            <h2 className={heading}>Maquiagem e direção estética</h2>
            <p className="mt-5 max-w-[56ch] text-lg leading-relaxed">
              O outro lado do trabalho: cor, textura e luz aplicadas ao rosto.
            </p>
            {/* No desktop cada foto cresce na medida da própria proporção, e todas ficam com a mesma altura. */}
            <div className="mt-12 columns-2 gap-4 md:flex">
              {makeupItems.map((item) => (
                <div
                  key={item.id}
                  className="mb-4 break-inside-avoid md:mb-0 md:min-w-0 md:basis-0"
                  style={{ flexGrow: item.width / item.height }}
                >
                  <MediaCard item={item} sizes="(min-width: 768px) 25vw, 50vw" />
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className={section}>
          <h2 className={heading}>O que orienta cada peça</h2>
          <ul className="mt-12 grid gap-5 md:grid-cols-3">
            {strengths.map(({ title, text }) => (
              <li key={title} className="border-2 border-ink p-7">
                <h3 className="text-xl font-semibold">{title}</h3>
                <p className="mt-3 leading-relaxed text-ink/80">{text}</p>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <footer className="bg-pink">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20">
          <p className={`${heading} text-white`}>{links.length > 0 ? 'Vamos conversar?' : profile.name}</p>
          {links.length > 0 && (
            <ul className="mt-8 flex flex-wrap gap-3">
              {links.map((link) => (
                <li key={link.kind}>
                  <a href={link.href} className="block bg-ink px-6 py-3.5 font-semibold text-white transition-colors hover:bg-white hover:text-ink">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
          <p className="mt-8 font-medium">
            {links.length > 0 && `${profile.name}, `}
            {profile.role} em {profile.location}
          </p>
        </div>
      </footer>
    </>
  );
}
