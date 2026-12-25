import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { MenuTeaser } from "@/components/menu-teaser";
import { PhotoSlot } from "@/components/photo-slot";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { Button } from "@/components/ui/button";
import { KeywordTicker } from "@/components/ui/keyword-ticker";
import { Eyebrow, SectionHeader } from "@/components/ui/section-header";
import { StatementBand } from "@/components/ui/statement-band";
import { cn } from "@/lib/cn";
import { faqs } from "@/lib/faq";
import { photos } from "@/lib/photos";
import { site } from "@/lib/site";
import logoMark from "@/public/brand/logo-mark.png";

const rise = "motion-safe:animate-hero-rise";

/** A narrow and a wide column on laptops, stacked on phones. */
const twoColumns =
  "grid gap-x-16 gap-y-8 laptop:grid-cols-[minmax(0,1fr)_minmax(0,1.7fr)]";

const dictionary = [
  {
    word: "po·jok",
    definition:
      "Sudut yang hangat dan agak tersembunyi, tempat kabur sebentar dari hiruk-pikuk.",
  },
  {
    word: "ca·py",
    definition:
      "Kependekan dari capybara, hewan yang terkenal santai dan akrab sama siapa aja.",
  },
];

// Why Pojok Capy is worth a visit: a bold hook, then one supporting line.
// House rules (laptop, colokan) live in the FAQ instead.
const houseNotes = [
  {
    title: "Tinggal nyebrang dari Unpar.",
    body: "Gerbang belakang kampus persis di seberang, jadi kabur sebentar di sela kelas pun keburu.",
  },
  {
    title: "Ada pojok paling tenang.",
    body: "Sudut belakang kami sisakan buat baca, me-time, atau sekadar diem sebentar.",
  },
  {
    title: "Ngobrol jadi gampang.",
    body: "Musiknya sengaja pelan, mejanya berdekatan. Datang sendirian pun nggak bakal canggung, barista kami senang diajak ngobrol.",
  },
];

const visitInfo: { label: string; value: ReactNode }[] = [
  { label: "Alamat", value: site.address },
  { label: "Buka", value: `Tiap hari, ${site.hours}` },
  {
    label: "Bayar",
    value: <span className="inline-block first-letter:uppercase">{site.payment}</span>,
  },
  {
    label: "Kabar menu baru",
    value: (
      <a
        href={site.instagramUrl}
        className="text-peach underline underline-offset-4 hover:text-surface-raised"
      >
        {site.instagramHandle} di Instagram
      </a>
    ),
  },
];

const publishedFaqs = faqs.filter((faq) => faq.published);

export default function Home() {
  return (
    // Positioned, so the hero photo can sit in the page's corner, behind the header.
    <div className="relative">
      <SiteHeader page="home" />

      <main>
        <section id="top">
          <div className="ml-auto w-[76vw] laptop:absolute laptop:top-0 laptop:right-0 laptop:w-[min(50vw,680px)]">
            <PhotoSlot
              {...photos.hero}
              ratio="1/1"
              shape="corner"
              sizes="(min-width: 861px) min(50vw, 680px), 76vw"
              preload
            />
          </div>
          <div className="page-container relative pt-7 pb-[clamp(56px,8vw,104px)] laptop:pt-[clamp(56px,8vw,112px)]">
            <Eyebrow className={cn(rise, "[animation-delay:50ms]")}>
              Kedai di Bukit Jarian, Bandung
            </Eyebrow>
            <h1
              className={cn(
                rise,
                "mt-[18px] font-display text-[clamp(72px,10vw,128px)] leading-[0.92] font-extrabold tracking-[-0.02em] text-terracotta [animation-delay:180ms]",
              )}
            >
              Pojok
              <br />
              Capy
            </h1>
            <p
              className={cn(
                rise,
                "mt-7 max-w-[21ch] text-[clamp(24px,2.5vw,32px)] leading-[1.3] font-bold text-ink [animation-delay:320ms]",
              )}
            >
              Teras komunal untuk melipir, rehat, dan ngobrol tanpa beban.
            </p>
            <p
              className={cn(
                rise,
                "mt-[18px] text-[17px] leading-[1.65] text-ink-muted [animation-delay:320ms]",
              )}
            >
              Buka tiap hari, {site.hours}.
            </p>
            <div
              className={cn(
                rise,
                "mt-7 flex flex-wrap gap-3 [animation-delay:460ms]",
              )}
            >
              <Button href="/menu">Lihat menu</Button>
              <Button variant="ghost" href="#kunjungi">
                Petunjuk arah
              </Button>
            </div>
          </div>
        </section>

        <KeywordTicker />

        <section id="tentang" className="bg-surface-alt py-section">
          <div className="reveal page-container">
            <SectionHeader title="Dari mana namanya" />
            <dl className="mt-10 grid border-y border-line-strong laptop:grid-cols-2">
              {dictionary.map((entry, i) => (
                <div
                  key={entry.word}
                  className={cn(
                    "py-8",
                    i === 0
                      ? "pr-10"
                      : "border-t border-line-strong laptop:border-t-0 laptop:border-l laptop:pl-10",
                  )}
                >
                  <dt className="font-display text-[clamp(52px,6.5vw,88px)] leading-none font-extrabold tracking-[-0.02em] text-terracotta">
                    {entry.word}
                  </dt>
                  <dd className="mt-4 max-w-[34ch] text-xl leading-[1.55] text-ink">
                    {entry.definition}
                  </dd>
                </div>
              ))}
            </dl>
            <div className="mt-8 flex items-center gap-4">
              <Image
                src={logoMark}
                alt="Logo Pojok Capy: kapibara tidur di dalam lingkaran"
                className="size-16 flex-none object-contain"
              />
              <p className="max-w-[56ch] text-[17px] leading-[1.6] text-ink-muted">
                Di logo kami, si Capy lagi tidur di dalam lingkaran. Itu bayangan
                kami soal kamu yang lagi mampir.
              </p>
            </div>
          </div>
        </section>

        <section className="py-section">
          <div className="reveal page-container">
            <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2">
              <SectionHeader title="Coba ini dulu" />
              <Link
                href="/menu"
                className="link-underline inline-flex min-h-11 items-center text-lg font-extrabold text-terracotta-deep hover:text-terracotta-press"
              >
                Lihat semua menu
              </Link>
            </div>
            <MenuTeaser className="mt-9" />
          </div>
        </section>

        <section className="bg-surface-alt py-[clamp(80px,10vw,136px)]">
          <div className="page-container">
            <div className="reveal relative ml-[clamp(0px,calc(28vw-180px),180px)] max-w-[620px] -rotate-1 border border-line-strong bg-surface-raised px-[clamp(24px,4vw,48px)] pt-12 pb-10">
              <span
                aria-hidden="true"
                className="absolute -top-3 left-1/2 h-6 w-28 -translate-x-1/2 rotate-3 bg-terracotta-soft"
              />
              <h2 className="font-hand text-[clamp(28px,3.4vw,36px)] leading-[1.2] font-bold text-ink">
                Alasan kecil buat mampir
              </h2>
              <ol className="mt-6 flex list-decimal flex-col gap-[18px] pl-[26px] text-lg leading-[1.55] text-ink">
                {houseNotes.map((note) => (
                  <li key={note.title}>
                    <strong className="font-extrabold">{note.title}</strong>{" "}
                    {note.body}
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <StatementBand title="Hangatnya angkringan, nyamannya tempat nongkrong modern." />

        {publishedFaqs.length > 0 && (
          <section id="faq" className="py-section">
            <div className={cn("reveal page-container", twoColumns)}>
              <SectionHeader title="Yang sering ditanya" />
              <div className="border-t border-line-strong">
                {publishedFaqs.map((faq) => (
                  <details key={faq.question} className="group border-b border-line-strong">
                    <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 text-xl leading-[1.35] font-extrabold text-ink [&::-webkit-details-marker]:hidden">
                      {faq.question}
                      <span
                        aria-hidden="true"
                        className="flex-none text-[30px] leading-none font-normal text-terracotta-deep transition-transform duration-200 group-open:rotate-45 motion-reduce:transition-none"
                      >
                        +
                      </span>
                    </summary>
                    <p className="max-w-[56ch] pb-6 text-[17px] leading-[1.6] text-ink-muted">
                      {faq.answer}
                    </p>
                  </details>
                ))}
              </div>
            </div>
          </section>
        )}

        <section id="kunjungi" className="bg-ink py-section text-on-ink">
          <div className="reveal page-container">
            <h2 className="font-display text-[clamp(34px,4.2vw,54px)] leading-[1.08] font-extrabold tracking-[-0.01em] text-balance text-surface-raised">
              Mampir ke sini
            </h2>
            <div className={cn("mt-10", twoColumns)}>
              <div>
                <dl className="border-t border-ink-muted">
                  {visitInfo.map((info) => (
                    <div key={info.label} className="border-b border-ink-muted py-4">
                      <dt className="text-base leading-[1.4]">{info.label}</dt>
                      <dd className="mt-0.5 text-xl leading-[1.35] font-bold text-surface-raised">
                        {info.value}
                      </dd>
                    </div>
                  ))}
                </dl>
                <Button variant="light" href={site.mapsUrl} className="mt-7">
                  Buka di Google Maps
                </Button>
              </div>
              <iframe
                src={site.mapsEmbedUrl}
                title={`Peta lokasi ${site.name}`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="h-[440px] w-full rounded-sm bg-ink-muted"
              />
            </div>
          </div>
        </section>
      </main>

      <SiteFooter page="home" />
    </div>
  );
}
