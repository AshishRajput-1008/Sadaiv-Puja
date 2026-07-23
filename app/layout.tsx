import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css"; // put any extra custom overrides here if needed

import { Noto_Sans_Devanagari } from "next/font/google";
import ScrollToTop from "@/components/scroll-to-top";


import Header from "@/components/Header";
import Footer from "@/components/Footer";


const notoDevanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-devanagari",
  display: "swap",
});


export const metadata: Metadata = {
  title: "Sadaiv Puja",
  description: "India's Premium Online Spiritual Platform",
  // icons removed — now handled by explicit <link> tags in <head> below
};

// NOTE ON ASSETS:
// Move your existing CSS/JS files into the Next.js `public/` folder, e.g.:
//   public/ImageFolder/PujaLatest/Assets/css/...
//   public/ImageFolder/PujaLatest/Assets/js/...
//   public/rs-plugin/...
// Reference them below with a leading "/".
//
// IMPORTANT: The 5 Revolution Slider engine scripts (jquery.themepunch.tools,
// jquery.themepunch.revolution, home-4/rbtools, home-4/rs6, home-4/home-4.js)
// are intentionally NOT loaded here. They must load in strict sequential
// order, which next/script's "afterInteractive" strategy does not guarantee
// across multiple tags. HeroSlider.jsx loads them itself, one at a time,
// in the correct order. Loading them here AS WELL would double-initialize
// the plugin and break the slider.


export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
<html lang="en" className={`no-js ${notoDevanagari.variable}`}>
      <head>
    <meta charSet="utf-8" />
  <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />

  {/* Favicon - explicit tags with cache-buster */}
  <link rel="icon" href="/footerlogo.png" type="image/png" />
  <link rel="shortcut icon" href="/footerlogo.png" type="image/png" />
  <link rel="apple-touch-icon" href="/footerlogo.png" />

        {/* Bootstrap */}
        <link rel="stylesheet" href="/ImageFolder/PujaLatest/Assets/css/bootstrap.min.css" />

        {/* Font Awesome */}
        <link rel="stylesheet" href="/ImageFolder/PujaLatest/Assets/css/font-awesome.min.css" />

        {/* Simple Line Icons */}
        <link rel="stylesheet" href="/ImageFolder/PujaLatest/Assets/css/simple-line-icons.min.css" />

        {/* Themify Icons */}
        <link rel="stylesheet" href= "/css/themify-icons.css" />

        {/* Owl Carousel */}
        <link rel="stylesheet" href="/ImageFolder/PujaLatest/Assets/css/owl.carousel.min.css" />
        <link rel="stylesheet" href="/ImageFolder/PujaLatest/Assets/css/owl.theme.default.min.css" />

        {/* Magnific Popup */}
        <link rel="stylesheet" href="/ImageFolder/PujaLatest/Assets/css/magnific-popup.css" />

        {/* Color Panel */}
        <link rel="stylesheet" href="/ImageFolder/PujaLatest/Assets/css/color_panel.css" />
        <link
          rel="stylesheet"
          href="/ImageFolder/PujaLatest/Assets/css/color-schemes/red.css"
          id="changeable-colors"
        />

        {/* Main Style */}
        <link
          rel="stylesheet"
          href="/ImageFolder/PujaLatest/Assets/css/style.css"
          className="main-style"
        />

        {/* Revolution Slider CSS (skin CSS only — no JS here, see note above) */}
        <link rel="stylesheet" href="/rs-plugin/fonts/pe-icon-7-stroke/css/pe-icon-7-stroke.css" />
        <link rel="stylesheet" href="/rs-plugin/css/settings.css" />
        <link rel="stylesheet" href="/rs-plugin/css/home-2/rs6.css" />
        <link rel="stylesheet" href="/rs-plugin/css/home-3/rs6.css" />
        {/* Your active slider module is the "home-4" skin (Zegen-Home-4) —
            add this file once you've copied rs-plugin/css/home-4/rs6.css
            into public/rs-plugin/css/home-4/rs6.css from your original template. */}
        <link rel="stylesheet" href="/rs-plugin/css/home-4/rs6.css" />

        <style>{`#rev_slider_6_1_wrapper .tp-loader.spinner1{ background-color: #FFFFFF !important; }`}</style>
        <style>{`
          .rs-layer.Concept-Content a,.rs-layer.Concept-Content a:visited{color:#fff !important; border-bottom:1px solid #fff !important; font-weight:700 !important}
          .rs-layer.Concept-Content a:hover{border-bottom:1px solid transparent !important}
          .rs-layer.Concept-Content-Dark a,.rs-layer.Concept-Content-Dark a:visited{color:#000 !important; border-bottom:1px solid #000 !important; font-weight:700 !important}
          .rs-layer.Concept-Content-Dark a:hover{border-bottom:1px solid transparent !important}
          @media only screen and (max-width:575px){rs-layer.res-slide-btn{padding:7px 16px !important; font-size:13px !important}}
          #rev_slider_2_1_wrapper .uranus.tparrows{width:50px; height:50px; background:rgba(255,255,255,0)}
          #rev_slider_2_1_wrapper .uranus.tparrows:before{width:50px; height:50px; line-height:50px; font-size:40px; transition:all 0.3s;-webkit-transition:all 0.3s}
          #rev_slider_2_1_wrapper .uranus.tparrows.rs-touchhover:before{opacity:0.75}
        `}</style>
      </head>
      <body data-res-from="1025">
  <div className="page-wrapper">
        <div className="page-wrapper-inner">
          <Header />

          <main className="content-wrapper pad-none">
            <div className="content-inner">
              {children}
            </div>
          </main>

          <Footer />

          <ScrollToTop />
        </div>
      </div>

        <Script src="/ImageFolder/PujaLatest/Assets/js/jquery.min.js" strategy="beforeInteractive" />
        <Script src="/ImageFolder/PujaLatest/Assets/js/bootstrap.bundle.min.js" strategy="afterInteractive" />
        <Script src="/ImageFolder/PujaLatest/Assets/js/jquery.easing.min.js" strategy="afterInteractive" />
        <Script src="/ImageFolder/PujaLatest/Assets/js/owl.carousel.min.js" strategy="afterInteractive" />
        <Script src="/ImageFolder/PujaLatest/Assets/js/isotope.pkgd.min.js" strategy="afterInteractive" />
        <Script src="/ImageFolder/PujaLatest/Assets/js/jquery.magnific-popup.min.js" strategy="afterInteractive" />
        <Script src="/ImageFolder/PujaLatest/Assets/js/jquery.countdown.min.js" strategy="afterInteractive" />
        <Script src="/ImageFolder/PujaLatest/Assets/js/jquery.circle.progress.min.js" strategy="afterInteractive" />
        <Script src="/ImageFolder/PujaLatest/Assets/js/validator.min.js" strategy="afterInteractive" />
        <Script src="/ImageFolder/PujaLatest/Assets/js/smartresize.min.js" strategy="afterInteractive" />
        <Script src="/ImageFolder/PujaLatest/Assets/js/jquery.appear.min.js" strategy="afterInteractive" />
        <Script src="/ImageFolder/PujaLatest/Assets/js/custom.js" strategy="afterInteractive" />

        {/* Revolution Slider engine scripts REMOVED from here on purpose —
            HeroSlider.jsx loads them itself, sequentially, in the correct
            order. Do not re-add them here or the slider will double-init
            and fail to render. */}

        <Script src="/ImageFolder/PujaLatest/Assets/js/color-panel.js" strategy="afterInteractive" />

        {/* Tawk.to live chat */}
        {/* <Script id="tawkto" strategy="afterInteractive">
          {`
            var Tawk_API=Tawk_API||{}, Tawk_LoadStart=new Date();
            (function(){
              var s1=document.createElement("script"),s0=document.getElementsByTagName("script")[0];
              s1.async=true;
              s1.src='https://embed.tawk.to/5d529360eb1a6b0be6074b0c/default';
              s1.charset='UTF-8';
              s1.setAttribute('crossorigin','*');
              s0.parentNode.insertBefore(s1,s0);
            })();
          `}
        </Script> */}
      </body>
    </html>
  );
}