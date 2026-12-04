import Image from "next/image";
import { site, whatsappDisplay, whatsappLink } from "@/lib/site";

const collection = [
  { n: "01", name: "Curved sofas", src: "/images/curved-sofa.jpg", alt: "Sage green curved sectional sofa", flex: "flex-[1.5_1_360px]" },
  { n: "02", name: "Sectionals", src: "/images/sectional.jpg", alt: "Charcoal bouclé modular sectional with matching armchair", flex: "flex-[1_1_320px]" },
  { n: "03", name: "Beds", src: "/images/bed.jpg", alt: "Sage velvet upholstered bed with rounded headboard", flex: "flex-[1_1_320px]" },
];

const recentTop = [
  { src: "/images/recent-terracotta-sofa.jpg", alt: "Curved terracotta sofa in a sunlit room", flex: "flex-[1.6_1_420px]" },
  { src: "/images/recent-ivory-sectional.jpg", alt: "Ivory corner sectional with a glass coffee table", flex: "flex-[1_1_320px]" },
];
const recentBottom = [
  { src: "/images/recent-grey-modular.jpg", alt: "Grey modular corner sofa on a herringbone floor" },
  { src: "/images/recent-oat-bed.jpg", alt: "Oat linen upholstered bed with a rounded headboard" },
  { src: "/images/recent-boucle-chaise.jpg", alt: "Grey bouclé sofa with a wide chaise" },
];

const arrow = <span aria-hidden="true">&rarr;</span>;
const sectionHead = "flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2 border-t border-ink pt-4";

export default function Home() {
  const waHero = whatsappLink("Hi Elegant Furniture, I'd like to enquire about your furniture.");
  const waDelivery = whatsappLink("Hi Elegant Furniture, I'd like to arrange delivery. Here is my area and room:");

  return (
    <>
      <header className="flex flex-wrap items-center justify-between gap-x-8 gap-y-1 border-b border-rule px-8 py-3.5">
        <a href="#top" className="py-2.5 text-[17px] font-bold tracking-tight no-underline">
          {site.name}
        </a>
        <nav aria-label="Main" className="flex flex-wrap gap-x-7">
          {["Collection", "Recent", "Delivery", "Contact"].map((l) => (
            <a key={l} href={`#${l.toLowerCase()}`} className="py-3 text-[15px] font-medium no-underline">
              {l}
            </a>
          ))}
        </nav>
      </header>

      <main>
        <section id="top" className="flex flex-col gap-10 px-8 pb-10 pt-14">
          <h1 className="m-0 text-[clamp(46px,9vw,150px)] font-bold leading-[0.95] tracking-[-0.045em]">
            Elegant furniture.
            <br />
            Locally made.
          </h1>
          <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-6">
            <p className="m-0 max-w-[400px] text-[19px] text-muted">
              Sofas, sectionals and beds, made here and delivered to your home.
            </p>
            <a href={waHero} className="inline-flex min-h-14 items-center gap-4 bg-ink px-7 text-base font-semibold text-paper no-underline">
              Message us on WhatsApp {arrow}
            </a>
          </div>
        </section>

        <div className="relative aspect-video w-full">
          <Image src="/images/hero-navy-sofa.jpg" alt="Curved navy velvet sofa in a bright living room" fill priority sizes="100vw" className="object-cover" />
        </div>

        <section id="collection" className="flex flex-col gap-10 px-8 py-24">
          <div className={sectionHead}>
            <h2 className="m-0 text-[40px] font-bold leading-[1.1] tracking-[-0.03em]">Collection</h2>
            <span className="text-[15px] text-muted">Three things we make</span>
          </div>
          <div className="flex flex-wrap gap-3">
            {collection.map((c) => (
              <div key={c.n} className={`${c.flex} flex min-w-0 flex-col gap-3`}>
                <div className="relative h-[620px] w-full">
                  <Image src={c.src} alt={c.alt} fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
                </div>
                <div className="flex items-baseline justify-between gap-4 text-[17px] font-semibold">
                  <span className="flex gap-4">
                    <span className="font-medium text-muted">{c.n}</span>
                    <span>{c.name}</span>
                  </span>
                  <a
                    href={whatsappLink(`Hi Elegant Furniture, I'd like a quote for: ${c.name}.`)}
                    className="py-2 text-[15px] font-medium underline underline-offset-4"
                  >
                    Enquire
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="recent" className="flex flex-col gap-10 px-8 pb-24">
          <div className={sectionHead}>
            <h2 className="m-0 text-[40px] font-bold leading-[1.1] tracking-[-0.03em]">Recent</h2>
            <span className="text-[15px] text-muted">Pieces we have made lately</span>
          </div>
          <div className="flex flex-col gap-3">
            <div className="flex flex-wrap gap-3">
              {recentTop.map((r) => (
                <div key={r.src} className={`${r.flex} relative h-[540px] min-w-0`}>
                  <Image src={r.src} alt={r.alt} fill sizes="(min-width: 1024px) 55vw, 100vw" className="object-cover" />
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-3">
              {recentBottom.map((r) => (
                <div key={r.src} className="relative h-[420px] min-w-0 flex-[1_1_300px]">
                  <Image src={r.src} alt={r.alt} fill sizes="(min-width: 1024px) 33vw, 100vw" className="object-cover" />
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="delivery" className="bg-ink text-paper">
          <div className="flex flex-wrap items-stretch">
            <div className="flex min-w-0 flex-[1_1_440px] flex-col justify-between gap-12 px-8 py-24">
              <h2 className="m-0 text-[clamp(40px,5.4vw,84px)] font-bold leading-none tracking-[-0.04em]">
                Delivered, wrapped and put where you want it.
              </h2>
              <div className="flex flex-col items-start gap-6">
                <p className="m-0 max-w-[420px] text-lg text-[#c9c9c9]">Send us the room and we will sort out the rest.</p>
                <a href={waDelivery} className="inline-flex min-h-14 items-center gap-4 bg-paper px-7 text-base font-semibold text-ink no-underline">
                  Arrange delivery {arrow}
                </a>
              </div>
            </div>
            <div className="relative min-h-[760px] min-w-0 flex-[1_1_440px]">
              <Image src="/images/delivery.jpg" alt="A cream sectional and swivel chair delivered and set up in a customer's living room" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
            </div>
          </div>
        </section>

        <section id="contact" className="flex flex-col gap-14 px-8 pb-18 pt-24">
          <h2 className="m-0 text-[clamp(40px,7vw,112px)] font-bold leading-[0.98] tracking-[-0.045em]">Got a space to fill?</h2>
          <div className="flex flex-col">
            <ContactRow label="WhatsApp" href={site.whatsapp ? whatsappLink("Hi Elegant Furniture!") : undefined} value={whatsappDisplay()} top="border-ink" />
            <ContactRow label="Email" href={site.email ? `mailto:${site.email}` : undefined} value={site.email || "[YOUR EMAIL ADDRESS]"} top="border-rule" />
            <ContactRow label="Instagram" href={site.instagramUrl} value={`@${site.instagramHandle}`} top="border-rule" last />
          </div>
        </section>
      </main>

      <footer className="flex flex-wrap justify-between gap-x-6 gap-y-2 px-8 pb-8 text-sm text-muted">
        <span>{site.tagline}</span>
        <span>{site.name}</span>
      </footer>
    </>
  );
}

function ContactRow({ label, value, href, top, last }: { label: string; value: string; href?: string; top: string; last?: boolean }) {
  const cls = "text-[clamp(24px,3.4vw,48px)] font-semibold tracking-[-0.03em] no-underline";
  return (
    <div className={`flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2 border-t py-6 ${top} ${last ? "border-b border-b-ink" : ""}`}>
      <span className="text-[15px] text-muted">{label}</span>
      {href ? (
        <a href={href} className={cls}>{value}</a>
      ) : (
        <span className={cls}>{value}</span>
      )}
    </div>
  );
}
