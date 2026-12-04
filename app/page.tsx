import Image from "next/image";
import { site, whatsappLink } from "@/lib/site";
import { InstagramIcon, WhatsAppIcon } from "./icons";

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

const arrow = (
  <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1">
    &rarr;
  </span>
);
const sectionHead = "flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2 border-t border-ink pt-4";

// Image hover: the photo eases in a few percent inside a clipped frame.
const frame = "group relative overflow-hidden";
const photo = "object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]";

export default function Home() {
  const waHero = whatsappLink("Hi Elegant Furniture, I'd like to enquire about your furniture.");
  const waDelivery = whatsappLink("Hi Elegant Furniture, I'd like to arrange delivery. Here is my area and room:");

  return (
    <>
      <header className="flex flex-wrap items-center gap-x-8 gap-y-1 border-b border-rule px-8 py-3.5">
        <a href="#top" className="order-1 py-2.5 text-[17px] font-bold tracking-tight no-underline">
          {site.name}
        </a>
        <nav aria-label="Main" className="order-3 flex basis-full flex-wrap gap-x-7 sm:order-2 sm:ml-auto sm:basis-auto">
          {["Collection", "Recent", "Delivery", "Contact"].map((l) => (
            <a
              key={l}
              href={`#${l.toLowerCase()}`}
              className="py-3 text-[15px] font-medium no-underline underline-offset-[10px] decoration-2 hover:underline"
            >
              {l}
            </a>
          ))}
        </nav>
        <a
          href={waHero}
          aria-label="Message us on WhatsApp"
          className="order-2 -mr-2 ml-auto flex size-11 items-center justify-center text-ink transition-colors hover:text-[#1fa855] sm:order-3 sm:ml-0"
        >
          <WhatsAppIcon className="size-6" />
        </a>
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
            <a
              href={waHero}
              className="group inline-flex min-h-14 items-center gap-3 border border-ink bg-ink px-7 text-base font-semibold text-paper no-underline transition-colors duration-200 hover:bg-paper hover:text-ink"
            >
              <WhatsAppIcon className="size-5" />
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
            <span className="text-[15px] text-muted">What we make</span>
          </div>
          <div className="flex flex-wrap gap-3">
            {collection.map((c) => (
              <div key={c.n} className={`${c.flex} group flex min-w-0 flex-col gap-3`}>
                <div className="relative h-[620px] w-full overflow-hidden">
                  <Image src={c.src} alt={c.alt} fill sizes="(min-width: 1024px) 40vw, 100vw" className={photo} />
                </div>
                <div className="flex items-baseline justify-between gap-4 text-[17px] font-semibold">
                  <span className="flex gap-4">
                    <span className="font-medium text-muted">{c.n}</span>
                    <span>{c.name}</span>
                  </span>
                  <a
                    href={whatsappLink(`Hi Elegant Furniture, I'd like a quote for: ${c.name}.`)}
                    className="inline-flex items-center gap-2 py-2 text-[15px] font-medium underline underline-offset-4 decoration-1 transition-[text-underline-offset,color] duration-200 hover:text-[#1fa855] hover:underline-offset-[7px]"
                  >
                    <WhatsAppIcon className="size-4" />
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
                <div key={r.src} className={`${r.flex} ${frame} h-[540px] min-w-0`}>
                  <Image src={r.src} alt={r.alt} fill sizes="(min-width: 1024px) 55vw, 100vw" className={photo} />
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-3">
              {recentBottom.map((r) => (
                <div key={r.src} className={`${frame} h-[420px] min-w-0 flex-[1_1_300px]`}>
                  <Image src={r.src} alt={r.alt} fill sizes="(min-width: 1024px) 33vw, 100vw" className={photo} />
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
                <a
                  href={waDelivery}
                  className="group inline-flex min-h-14 items-center gap-3 border border-paper bg-paper px-7 text-base font-semibold text-ink no-underline transition-colors duration-200 hover:bg-ink hover:text-paper"
                >
                  <WhatsAppIcon className="size-5" />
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
            {site.whatsapp && (
              <ContactRow
                label="WhatsApp"
                href={whatsappLink("Hi Elegant Furniture!")}
                srLabel="Message us on WhatsApp"
                icon={<WhatsAppIcon className="size-[clamp(32px,4vw,56px)] shrink-0" />}
                top="border-ink"
              />
            )}
            {site.email && <ContactRow label="Email" href={`mailto:${site.email}`} value={site.email} top="border-rule" />}
            <ContactRow
              label="Instagram"
              href={site.instagramUrl}
              value={`@${site.instagramHandle}`}
              icon={<InstagramIcon className="size-[clamp(20px,3vw,44px)] shrink-0" />}
              top="border-rule"
              last
            />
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

type RowProps = {
  label: string;
  top: string;
  href?: string;
  value?: string;
  icon?: React.ReactNode;
  srLabel?: string;
  last?: boolean;
};

// Whole row is the link so the tap target is big on a phone. On hover the value slides left and turns WhatsApp green.
function ContactRow({ label, value, href, icon, srLabel, top, last }: RowProps) {
  const rowCls = `group flex flex-wrap items-center justify-between gap-x-8 gap-y-2 border-t py-6 no-underline ${top} ${
    last ? "border-b border-b-ink" : ""
  }`;
  const content = (
    <>
      <span className="text-[15px] text-muted">{label}</span>
      <span className="flex items-center gap-4 min-w-0 break-all text-[clamp(16px,3.4vw,48px)] font-semibold tracking-[-0.03em] transition-[transform,color] duration-200 group-hover:-translate-x-2 group-hover:text-[#1fa855]">
        {icon}
        {value}
        {srLabel && <span className="sr-only">{srLabel}</span>}
      </span>
    </>
  );
  return href ? (
    <a href={href} className={rowCls}>
      {content}
    </a>
  ) : (
    <div className={rowCls}>{content}</div>
  );
}
