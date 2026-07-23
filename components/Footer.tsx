'use client'
import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/aboutus/components/ui/Reveal";

import logo from "@/public/ImageFolder/PujaLatest/Assets/images/footer logo.png";

const SOCIAL_LINKS = [
  {
    href: "https://www.facebook.com/Puja-Services-732343723831037/",
    label: "Facebook",
    icon: "ti-facebook",
  },
  {
    href: "https://twitter.com/puja_services",
    label: "Twitter",
    icon: "ti-twitter",
  },
  {
    href: "https://www.instagram.com/pujaservicespvtltd/",
    label: "Instagram",
    icon: "ti-instagram",
  },
  {
    href: "https://www.youtube.com/channel/UC2Gd-bVQUts9ml0SG3IT2sA",
    label: "YouTube",
    icon: "ti-youtube",
  },
];

const QUICK_LINKS = [
  { href: "/All-Services", label: "ऑनलाइन पूजा बुकिंग" },
  { href: "All-Services", label: "माला जाप बुकिंग" },
  { href: "All-Servicess", label: "हवन बुकिंग" },
  { href: "All-Services", label: "वैदिक आशीर्वाद" },
  { href: "/contact-us", label: "संपर्क करें" },
];

const FEATURED_PUJAS = [
  {
    href: "/All-Services",
    title: "श्री सत्यनारायण व्रतम्",
    schedule: "प्रत्येक पूर्णिमा",
    image:
      "https://pswebservice.pujaservices.com//ImageFolder/pujas/sathyanarayanvratham.png",
  },
  {
    href: "/All-Services",
    title: "श्री केदारेश्वर स्वामी व्रतम्",
    schedule: "प्रत्येक सोमवार",
    image:
      "https://pswebservice.pujaservices.com//ImageFolder/pujas/kedharishwaranomu.jpg",
  },
];

// Shared heading treatment so all four columns line up and look intentional
function ColumnHeading({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="font-deva ml-[17px] flex items-center justify-center gap-4 text-lg font-bold text-white sm:justify-start">
      <span className="h-[3px] w-7 shrink-0 rounded bg-accent" />
      {children}
    </h3>
  );
}

export default function AboutUsFooter() {
  return (
    <footer
      id="about-footer"
      className="noise-maroon relative overflow-hidden pt-20 pb-10"
      style={{ background: "linear-gradient(150deg,#4A0A16 0%,#7A1024 55%,#4A0A16 100%)" }}
    >
      {/* Top wave divider — mirrors the CTA section's wave */}
      <svg
        className="absolute top-0 left-0 w-full rotate-180 opacity-25"
        viewBox="0 0 1440 180"
        preserveAspectRatio="none"
        aria-hidden
      >
        <path
          d="M0 180 L0 100 C120 40 220 140 340 90 C460 40 540 150 660 100 C780 50 860 150 980 95 C1100 40 1200 140 1320 90 C1380 65 1410 80 1440 100 L1440 180 Z"
          fill="#3A0A12"
        />
      </svg>

      {/* Diya glow accents */}
      <span
        className="diya-glow absolute top-20 left-[15%] h-2 w-2 rounded-full bg-accent"
        style={{ animationDelay: ".2s" }}
        aria-hidden
      />
      <span
        className="diya-glow absolute top-32 left-[42%] h-2.5 w-2.5 rounded-full bg-accent"
        style={{ animationDelay: ".9s" }}
        aria-hidden
      />
      <span
        className="diya-glow absolute top-16 left-[68%] h-2 w-2 rounded-full bg-accent"
        style={{ animationDelay: "1.5s" }}
        aria-hidden
      />
      <span
        className="diya-glow absolute bottom-24 left-[85%] h-2 w-2 rounded-full bg-accent"
        style={{ animationDelay: "2.1s" }}
        aria-hidden
      />

      <div className="relative mx-auto max-w-7xl px-6">
        <Reveal>
          {/* Brand row — logo lives here on its own line so it never pushes
              the "About" heading out of alignment with the other three
              column headings below. */}
        

          <div className="grid grid-cols-1 sm:pt-12 gap-10 text-center sm:grid-cols-2 sm:gap-12 sm:text-left lg:grid-cols-4">
            {/* About column */}
            <div>
             <div className="w-fit rounded-xl mb-6 mx-auto sm:ml-8 bg-white p-3 shadow-[0_8px_20px_rgba(0,0,0,0.25)]">
              <Image
                src={logo}
                alt="Puja Services"
                width={170}
                height={55}
                className="h-auto w-[150px] object-contain"
                priority
              />
            </div>
              <p className="mt-6 leading-loose text-white/70">
                पूजा सर्विसेज़ सभी हिंदू धार्मिक आवश्यकताओं और आध्यात्मिक सेवाओं के लिए
                अग्रणी डिजिटल मंच है।
              </p>
              <div className="mt-6 flex justify-center gap-3 sm:justify-start ml-[36px]">
                {SOCIAL_LINKS.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-accent hover:text-[#4A0A16]"
                  >
                    <span className={social.icon} />
                  </a>
                ))}
              </div>
            </div>

            {/* Quick links */}
            <div>
              <ColumnHeading>त्वरित लिंक</ColumnHeading>
              <ul style={{marginTop:"40px"}} className=" space-y-3 mt-[40px]">
                {QUICK_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-white/70 transition hover:pl-1 hover:text-accent"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Pujas */}
            <div>
              <ColumnHeading>पूजाएँ</ColumnHeading>
              <ul style={{marginTop:"37px"}} className="mt-6 space-y-5">
                {FEATURED_PUJAS.map((puja) => (
                  <li
                    key={puja.href}
                    className="flex justify-center gap-4 text-left sm:justify-start"
                  >
                    <a href={puja.href} className="shrink-0">
                      <img
                        src={puja.image}
                        alt={puja.title}
                        width={64}
                        height={64}
                        loading="lazy"
                        className="h-16 w-16 rounded-lg object-cover"
                      />
                    </a>
                    <div>
                      <a
                        href={puja.href}
                        className="font-medium text-white transition hover:text-accent"
                      >
                        {puja.title}
                      </a>
                      <p className="mt-1 text-sm italic text-white/60">
                        {puja.schedule}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Newsletter */}
            <div>
              <ColumnHeading>सब्सक्राइब करें!</ColumnHeading>
              <p className="mt-6 leading-loose text-white/70">
                आगामी पूजाओं, आध्यात्मिक विचारों और विशेष आशीर्वादों की जानकारी पाएं। हमारे साथ
                जुड़ें और अपनी भक्ति को जीवंत रखें!
              </p>
              <form
                action="/subscribe-pujaservices"
                method="post"
                className="mt-6 flex overflow-hidden rounded-full bg-white/10 ring-1 ring-white/20"
              >
                {/* <input
                  type="email"
                  name="email"
                  autoComplete="off"
                  required
                  aria-label="ईमेल पता"
                  placeholder="ईमेल पता"
                  className="min-w-0 flex-1 bg-transparent px-5 py-3 text-white placeholder-white/50 outline-none"
                /> */}
                <button
                  type="submit"
                  className="btn-gold shrink-0 px-6 py-3 font-medium"
                >
                  सब्सक्राइब करें
                </button>
              </form>
            </div>
          </div>
        </Reveal>

        {/* Bottom bar */}
        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/15 pt-8 text-sm md:flex-row">
          <p className="text-white/60">
            कॉपीराइट © 2026{" "}
            <Link href="/" className="text-white/80 hover:text-accent">
              पूजा सर्विसेज़
            </Link>
          </p>
          <div className="flex flex-wrap justify-center gap-6">
            <Link href="/privacy" className="text-white/60 transition hover:text-accent">
              गोपनीयता
            </Link>
            <Link
              href="/terms-and-conditions"
              className="text-white/60 transition hover:text-accent"
            >
              नियम एवं शर्तें
            </Link>
            <Link href="/contact-us" className="text-white/60 transition hover:text-accent">
              संपर्क करें
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}