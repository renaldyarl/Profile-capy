import type { Metadata } from "next";
import { MenuBoards } from "@/components/menu-boards";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { SectionHeader } from "@/components/ui/section-header";
import { recommendations } from "@/lib/menu";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Menu",
};

const hasRecommendations = recommendations.length > 0;

const priceNote = (
  <p className="text-[17px] leading-[1.65] text-ink-muted">
    Harga bisa berubah sewaktu-waktu. Menu musiman datang dan pergi.
  </p>
);

export default function MenuPage() {
  return (
    <>
      <SiteHeader page="menu" />

      <main>
        <section
          id="top"
          className="page-container pt-[clamp(24px,5vw,56px)] pb-11 motion-safe:animate-rise"
        >
          <h1 className="font-display text-[clamp(88px,16vw,200px)] leading-[0.84] font-extrabold tracking-[-0.03em] text-terracotta">
            Menu
          </h1>
          <p className="mt-7 max-w-[32ch] text-[clamp(22px,2.2vw,28px)] leading-[1.3] font-bold text-ink">
            Pesan di bar ya. Bingung? Tanya barista
            {hasRecommendations && ", atau lihat bagian paling bawah"}.
          </p>
          <p className="mt-3.5 text-[17px] leading-[1.65] text-ink-muted">
            Buka tiap hari, {site.hours}. Bayar {site.payment}.
          </p>
        </section>

        {/* A fragment of the tabs and boards, so the tabs stay sticky across all of <main>. */}
        <MenuBoards />

        {hasRecommendations ? (
          <section
            id="bingung-pilih"
            className="scroll-mt-20 bg-surface-alt py-[clamp(56px,7vw,96px)]"
          >
            <div className="reveal page-container">
              <SectionHeader title="Bingung pilih?" />
              <dl className="mt-8 max-w-[760px] border-t border-line-strong text-xl leading-[1.35]">
                {recommendations.map((rec) => (
                  <div
                    key={rec.mood}
                    className="flex flex-wrap justify-between gap-x-6 gap-y-1 border-b border-line-strong py-[18px]"
                  >
                    <dt>{rec.mood}</dt>
                    <dd className="font-extrabold">{rec.menu}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-7">{priceNote}</div>
            </div>
          </section>
        ) : (
          <div className="page-container pb-[clamp(56px,7vw,96px)]">{priceNote}</div>
        )}
      </main>

      <SiteFooter page="menu" />
    </>
  );
}
