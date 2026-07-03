import type { ReactNode } from "react";

const OFFER_URL = "https://nanodefensepro24.com/text.php#aff=junioralbertia81f";

const formulaComponents = [
  "Nano Silver",
  "Nano Curcumin",
  "Nano Quercetin",
  "Luteolin",
  "Deoxyribonuclease (DNase)",
  "Cape Aloe",
];

const importantInformation = [
  "NanoDefense Pro should only be used according to the manufacturer's instructions.",
  "This product is not intended to replace healthy lifestyle habits or professional guidance.",
  "Individual experiences and outcomes may vary from person to person.",
  "The information provided on this website is intended for educational and informational purposes only.",
  "This content does not constitute medical advice, diagnosis, treatment, or professional healthcare recommendations.",
  "This product is not intended to diagnose, treat, cure, or prevent any disease.",
  "Never discontinue prescribed medications or medical treatments without consulting your healthcare provider.",
  "Individuals who are pregnant, nursing, taking medications, under medical supervision, or managing existing health conditions should seek professional advice before using any supplement, wellness, or personal care product.",
];

const cookieUses = [
  "Improve website functionality and user experience;",
  "Ensure proper website performance;",
  "Analyze anonymous usage statistics and website traffic;",
  "Measure advertising campaign effectiveness;",
  "Personalize content and site functionality.",
];

function ProductBottle() {
  return (
    <div className="product-scene animate-bottle-float" aria-label="NanoDefense Pro product bottle illustration">
      <span className="atmosphere-dot left-[8%] top-[8%] h-14 w-14 animate-drift-slow" />
      <span className="atmosphere-dot right-[14%] top-[18%] h-9 w-9 animate-drift-medium" />
      <span className="atmosphere-dot left-[14%] top-[42%] h-20 w-20 animate-drift-medium" />
      <span className="atmosphere-dot right-[4%] top-[40%] h-16 w-16 animate-drift-slow" />

      <div className="absolute bottom-4 left-1/2 h-12 w-72 -translate-x-1/2 rounded-full bg-black/40 blur-2xl" />

      <div className="absolute bottom-14 left-3 h-24 w-32 sm:left-9">
        <div className="absolute bottom-0 left-0 h-16 w-16 rotate-[-18deg] rounded-full border-[7px] border-[#d7791f] bg-[#f0a234] shadow-lg shadow-black/20" />
        <div className="absolute bottom-5 left-9 h-16 w-16 rotate-[15deg] rounded-full border-[7px] border-[#d7791f] bg-[#f6b13c] shadow-lg shadow-black/20" />
        <div className="absolute bottom-2 left-12 h-10 w-20 rotate-[22deg] rounded-full bg-[#b86624]" />
      </div>

      <div className="absolute bottom-12 right-0 h-32 w-40 sm:right-6">
        <span className="aloe-leaf left-2 rotate-[-42deg]" />
        <span className="aloe-leaf left-14 rotate-[-18deg]" />
        <span className="aloe-leaf left-24 rotate-[14deg]" />
        <span className="aloe-leaf left-32 rotate-[40deg]" />
      </div>

      <div className="absolute left-1/2 top-12 z-20 h-16 w-40 -translate-x-1/2 overflow-hidden rounded-t-xl rounded-b-md bg-[repeating-linear-gradient(90deg,#070707_0_4px,#171717_4px_8px)] shadow-2xl shadow-black/40 sm:top-16 sm:h-[72px] sm:w-48">
        <div className="h-full w-full bg-gradient-to-r from-white/5 via-transparent to-black/30" />
      </div>
      <div className="absolute left-1/2 top-[104px] z-10 h-24 w-28 -translate-x-1/2 bg-gradient-to-r from-[#1a0702] via-[#61270e] to-[#170703] shadow-xl shadow-black/30 sm:top-[128px] sm:w-32" />
      <div className="bottle-body">
        <div className="absolute inset-y-8 left-7 w-8 rounded-full bg-white/10 blur-sm" />
        <div className="absolute inset-y-10 right-5 w-4 rounded-full bg-black/20 blur-sm" />
        <div className="bottle-label">
          <div className="mx-auto mt-3 flex h-11 w-11 items-center justify-center rounded-full bg-white/85 shadow-inner">
            <span className="h-7 w-5 rounded-full bg-gradient-to-b from-fuchsia-500 to-cyan-500" />
          </div>
          <div className="mt-3 text-center font-semibold leading-none tracking-[0.18em] text-slate-700">
            <span className="block text-lg">NANO</span>
            <span className="block text-[19px] text-slate-800">DEFENSE</span>
            <span className="block text-sm font-normal tracking-[0.28em]">PRO</span>
          </div>
          <div className="mx-auto mt-4 w-[72%] rounded-full bg-purple-700/85 px-2 py-1 text-center text-[9px] font-semibold uppercase tracking-[0.16em] text-white">
            Personal Care Formula
          </div>
          <div className="mt-4 grid grid-cols-2 gap-1 px-4 text-center text-[9px] font-semibold uppercase tracking-[0.08em] text-slate-700">
            <span className="rounded bg-white/55 py-1">Skin</span>
            <span className="rounded bg-white/55 py-1">Nails</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-30 border-b border-white/10 bg-[#080808]/90 text-white backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:h-[72px] sm:px-8">
        <a href="#top" className="group leading-none" aria-label="NanoDefense Pro home">
          <span className="block text-center text-2xl font-light tracking-[0.22em] sm:text-3xl">NANO</span>
          <span className="block text-center text-xl font-semibold tracking-[0.08em] text-white/65 sm:text-2xl">
            DEFENSE<span className="font-light text-white/45">PRO</span>
          </span>
        </a>
        <nav className="hidden items-center gap-9 text-sm font-medium text-white/70 md:flex">
          <a className="transition hover:text-white" href="#about">
            About
          </a>
          <a className="transition hover:text-white" href="#ingredients">
            Ingredients
          </a>
          <a className="transition hover:text-white" href="#disclaimer">
            Disclaimer
          </a>
        </nav>
        <a
          href={OFFER_URL}
          target="_self"
          className="rounded-md bg-cyan-500 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-cyan-950/30 transition hover:-translate-y-0.5 hover:bg-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-200"
        >
          Order Now
        </a>
      </div>
    </header>
  );
}

function CookiePopup() {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4" role="presentation">
      <div className="absolute inset-0 bg-[#061722]/45 backdrop-blur-[3px]" />
      <section
        className="cookie-modal relative w-full max-w-[600px] overflow-hidden rounded-[22px] bg-white px-8 py-10 text-center text-slate-700 shadow-2xl shadow-black/30 sm:px-9 sm:py-12"
        role="dialog"
        aria-modal="true"
        aria-labelledby="cookie-title"
      >
        <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#5b6cff] via-[#f04ab8] to-[#10b8d4]" />
        <h2 id="cookie-title" className="text-3xl font-medium tracking-tight text-slate-800">
          Cookie Policy
        </h2>
        <p className="mx-auto mt-6 max-w-[510px] text-base leading-7 text-slate-600">
          This site uses cookies to personalize content and ads, provide social media features, and analyze our traffic.
          By clicking "Allow", you agree to the use of cookies. For more information, visit our Cookie Policy.
        </p>
        <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href={OFFER_URL}
            target="_self"
            className="flex min-h-14 w-full items-center justify-center rounded-2xl bg-[#3486bd] px-10 text-base font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#2775aa] focus:outline-none focus:ring-2 focus:ring-[#3486bd]/40 sm:w-[120px]"
          >
            Allow
          </a>
          <a
            href={OFFER_URL}
            target="_self"
            className="flex min-h-14 w-full items-center justify-center rounded-2xl border border-slate-200 bg-white px-10 text-base font-medium text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-slate-300 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-slate-300 sm:w-[120px]"
          >
            Close
          </a>
        </div>
        <div className="mt-8 border-t border-slate-200 pt-7 text-xs text-slate-500">Your privacy matters to us</div>
      </section>
    </div>
  );
}

function SectionIntro({
  eyebrow,
  title,
  children,
  inverse = false,
}: {
  eyebrow: string;
  title: string;
  children: ReactNode;
  inverse?: boolean;
}) {
  return (
    <div className="max-w-3xl">
      <p className={`text-sm font-semibold uppercase tracking-[0.24em] ${inverse ? "text-cyan-200" : "text-cyan-700"}`}>{eyebrow}</p>
      <h2 className={`mt-4 text-4xl font-semibold tracking-tight sm:text-5xl ${inverse ? "text-white" : "text-slate-950"}`}>{title}</h2>
      <div className={`mt-6 space-y-5 text-lg leading-8 ${inverse ? "text-white/72" : "text-slate-600"}`}>{children}</div>
    </div>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-[#f5f7f4] text-slate-900">
      <Header />

      <main id="top" className="blurred-page relative overflow-hidden transition duration-500">
        <section className="relative min-h-screen overflow-hidden bg-[#12384c] text-white">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_36%,rgba(79,173,188,0.34),transparent_28%),radial-gradient(circle_at_82%_20%,rgba(0,9,18,0.34),transparent_30%),linear-gradient(120deg,#143a4f_0%,#0c3148_48%,#072236_100%)]" />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,0.16),transparent_42%,rgba(0,0,0,0.28))]" />

          <div className="relative mx-auto grid min-h-screen max-w-7xl items-center gap-10 px-5 pb-16 pt-28 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:pt-24">
            <div className="order-2 flex justify-center lg:order-1">
              <ProductBottle />
            </div>

            <div className="order-1 max-w-3xl pt-6 lg:order-2 lg:pt-0">
              <h1 className="max-w-4xl text-[clamp(4rem,11vw,9rem)] font-light leading-[0.82] tracking-[0.1em] text-white">
                NANO
                <span className="mt-3 block text-[clamp(2.5rem,6.3vw,5.8rem)] font-semibold tracking-[0.02em] text-white/80">
                  DEFENSE PRO
                </span>
              </h1>
              <p className="mt-8 max-w-2xl text-xl leading-8 text-white/72 sm:text-2xl sm:leading-9">
                A transparent educational overview of a wellness and personal care formula for daily skin and nail appearance routines.
              </p>
              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <a
                  href={OFFER_URL}
                  target="_self"
                  className="rounded-md bg-cyan-500 px-8 py-4 text-base font-bold text-white shadow-xl shadow-cyan-950/30 transition hover:-translate-y-0.5 hover:bg-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-200"
                >
                  Visit Official Website
                </a>
                <a
                  href={OFFER_URL}
                  target="_self"
                  className="rounded-md border border-white/30 px-8 py-4 text-base font-semibold text-white transition hover:-translate-y-0.5 hover:border-white/70 hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-white/40"
                >
                  See Product Details
                </a>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="px-5 py-24 sm:px-8 lg:py-32">
          <div className="mx-auto max-w-7xl">
            <SectionIntro eyebrow="About" title="About NanoDefense Pro">
              <p>
                NanoDefense Pro is a wellness and personal care formula designed to complement daily routines focused on maintaining the appearance and care of skin and nails.
              </p>
              <p>
                Its formulation combines naturally derived ingredients with nanotechnology delivery systems intended to support uniform ingredient distribution and convenient application as part of regular personal care practices.
              </p>
            </SectionIntro>
          </div>
        </section>

        <section className="border-t border-slate-200 bg-white px-5 py-24 sm:px-8 lg:py-32">
          <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.82fr_1fr] lg:items-start">
            <SectionIntro eyebrow="Technology" title="Nano-sized formulation technology">
              <p>
                NanoDefense Pro incorporates nano-sized ingredients, a technology commonly used in cosmetic and personal care products to improve formulation characteristics and support product application.
              </p>
            </SectionIntro>
            <div className="relative pt-3 text-lg leading-8 text-slate-600 lg:pt-16">
              <p>
                The information on this page is provided for educational and informational purposes only, with a focus on product overview, responsible use, and transparent disclosure.
              </p>
            </div>
          </div>
        </section>

        <section id="ingredients" className="border-t border-slate-200 px-5 py-24 sm:px-8 lg:py-32">
          <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[0.9fr_1.1fr]">
            <SectionIntro eyebrow="Formula Components" title="Ingredients may vary by batch">
              <p>
                Depending on the manufacturing batch and product version, NanoDefense Pro may contain ingredients such as the components listed here.
              </p>
              <p>
                These ingredients are commonly found in products developed for personal care, cosmetic applications, and wellness-related routines.
              </p>
            </SectionIntro>
            <div className="divide-y divide-slate-200 border-y border-slate-200">
              {formulaComponents.map((component) => (
                <div key={component} className="flex items-center justify-between gap-6 py-5">
                  <span className="text-xl font-medium text-slate-900">{component}</span>
                  <span className="h-px flex-1 bg-slate-200" />
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-slate-200 bg-[#0d2d41] px-5 py-24 text-white sm:px-8 lg:py-32">
          <div className="mx-auto max-w-7xl">
            <SectionIntro eyebrow="Manufacturing Standards" title="Quality control information" inverse>
              <p>
                According to publicly available manufacturer information, the product is produced in facilities that follow applicable quality control procedures and manufacturing standards.
              </p>
              <p>
                Some product versions may also be manufactured using non-GMO ingredients and may be free from gluten-containing components.
              </p>
            </SectionIntro>
          </div>
        </section>

        <section className="border-t border-slate-200 bg-white px-5 py-24 sm:px-8 lg:py-32">
          <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[0.75fr_1.25fr]">
            <SectionIntro eyebrow="Important Information" title="Responsible use notice">
              <p>
                Please review this information before using any supplement, wellness, cosmetic, or personal care product.
              </p>
            </SectionIntro>
            <ul className="space-y-5 text-lg leading-8 text-slate-600">
              {importantInformation.map((item) => (
                <li key={item} className="flex gap-4 border-b border-slate-200 pb-5 last:border-b-0">
                  <span className="mt-3 h-2 w-2 flex-none rounded-full bg-cyan-600" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="disclaimer" className="border-t border-slate-200 px-5 py-24 sm:px-8 lg:py-32">
          <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[0.88fr_1.12fr]">
            <SectionIntro eyebrow="Medical Disclaimer" title="Professional guidance matters">
              <p>
                Always consult a physician, pharmacist, or qualified healthcare professional before using any medication, supplement, cosmetic product, or wellness-related product.
              </p>
              <p>
                If you have questions regarding ingredients, potential sensitivities, or compatibility with medications or medical conditions, seek professional medical guidance before use.
              </p>
            </SectionIntro>
            <div className="border-l border-slate-300 pl-8 text-lg leading-8 text-slate-600">
              <p>
                This content does not constitute medical advice, diagnosis, treatment, or professional healthcare recommendations. This product is not intended to diagnose, treat, cure, or prevent any disease.
              </p>
            </div>
          </div>
        </section>

        <section id="cookie-policy" className="border-t border-slate-200 bg-white px-5 py-24 sm:px-8 lg:py-32">
          <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[0.8fr_1.2fr]">
            <SectionIntro eyebrow="Cookie Policy Notice" title="How this site uses cookies">
              <p>This website uses cookies and similar technologies to:</p>
            </SectionIntro>
            <div>
              <ul className="space-y-5 text-lg leading-8 text-slate-600">
                {cookieUses.map((item) => (
                  <li key={item} className="flex gap-4">
                    <span className="mt-3 h-2 w-2 flex-none rounded-full bg-cyan-600" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-8 text-lg leading-8 text-slate-600">
                By continuing to use this website, you agree to the use of cookies in accordance with our Privacy Policy and Cookie Policy.
              </p>
              <p className="mt-5 text-lg leading-8 text-slate-600">
                Users may manage, limit, or disable cookies at any time through their browser settings.
              </p>
            </div>
          </div>
        </section>

        <section className="border-t border-slate-200 px-5 py-24 sm:px-8 lg:py-32">
          <div className="mx-auto max-w-7xl">
            <SectionIntro eyebrow="Transparency Statement" title="Clear and responsible information">
              <p>
                Our goal is to provide clear, transparent, and responsible information while respecting applicable advertising and consumer protection guidelines.
              </p>
              <p>
                Visitors are encouraged to consult qualified healthcare professionals regarding personal health decisions and individual circumstances.
              </p>
              <p>
                By using this website, users acknowledge that the information presented is educational in nature and does not replace professional medical advice or individualized healthcare recommendations.
              </p>
            </SectionIntro>
            <div className="mt-12">
              <a
                href={OFFER_URL}
                target="_self"
                className="rounded-md bg-slate-950 px-8 py-4 text-base font-bold text-white transition hover:-translate-y-0.5 hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-400"
              >
                Continue to Official Website
              </a>
            </div>
          </div>
        </section>
      </main>

      <CookiePopup />
    </div>
  );
}