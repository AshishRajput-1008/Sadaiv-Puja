import Header from "../components/Header";
import HeroSlider from "../components/HeroSlider";
import FeatureHighlights from "../components/FeatureHighlights";
import PromoSplitSection from "../components/PromoSplitSection";
import PujasSection from "../components/PujasSection";
import VideoBanner from "../components/VideoBanner";
import PrimaryServicesBanner from "../components/PrimaryServicesBanner";
import ServiceFeatureBoxes from "../components/ServiceFeatureBoxes";
import MinistriesCarousel from "../components/MinistriesCarousel";
import ContactHeader from "../components/ContactHeader";
import ContactForm from "../components/ContactForm";
import RegisterPriest from "../components/RegisterPriest";
import Footer from "../components/Footer";
import ScrollToTop from "../components/scroll-to-top";
import matabaglamukhipuja from "@/public/ImageFolder/PujaLatest/Assets/images/old puja image/maa baglamukhi mata puja.png";

const IMG_BASE =
  "https://pswebservice.pujaservices.com//ImageFolder/PujaLatest/Assets/images";

export default function HomePage() {
  return (
    <div className="page-wrapper">
      <div className="page-wrapper-inner">
        {/* <Header /> */}

        <div className="content-wrapper pad-none">
          <div className="content-inner">
            <HeroSlider />

            <FeatureHighlights />

            <PujasSection />

            <PromoSplitSection
              subtitle="कॉर्पोरेट पूजा सेवाएं बुक करें"
              title="कॉर्पोरेट पूजा सेवाओं के साथ अपने व्यवसाय में लाएं दिव्य आशीर्वाद"
              description="अपने कार्यस्थल पर हमारी दैनिक और साप्ताहिक कॉर्पोरेट पूजा सेवाओं के माध्यम से दिव्य आशीर्वाद और सकारात्मक ऊर्जा लाएं। चाहे आप ऑफिस, दुकान, स्टोर, शोरूम या कोई अन्य व्यावसायिक प्रतिष्ठान चलाते हों, हमारे अनुभवी पंडित आपके स्थान पर आकर विधिपूर्वक निर्धारित पूजा संपन्न करेंगे। अपने व्यवसाय के लिए शांतिपूर्ण, समृद्ध और आध्यात्मिक रूप से सकारात्मक वातावरण बनाने हेतु दैनिक या साप्ताहिक योजना चुनें।"
              ctaHref="/All-Services"
              ctaLabel="और जानें"
              image={`${IMG_BASE}/corporate.jpg`}
              badge={undefined}
            />

            <VideoBanner />
            <PromoSplitSection
              subtitle="आपके खास दिनों के लिए!"
              title="आपके खास दिनों के लिए वैदिक आशीर्वाद!"
              description="वैदिक आशीर्वाद की दिव्य शक्ति के साथ अपने खास अवसरों को यादगार बनाएं। चाहे जन्मदिन हो, शादी हो, वर्षगांठ हो या कोई भी महत्वपूर्ण पल — हमारे अनुभवी पंडितों द्वारा किए गए प्रामाणिक वैदिक अनुष्ठानों के माध्यम से पवित्र आशीर्वाद प्राप्त करें। अपने और अपने प्रियजनों के लिए सकारात्मक ऊर्जा, समृद्धि और आध्यात्मिक कल्याण को आमंत्रित करें। अपने पलों को दिव्य कृपा और सनातन परंपराओं के साथ मनाएं!"
              ctaHref="/All-Services"
              ctaLabel="और जानें"
              image={matabaglamukhipuja.src}
              imageRadius={false}
              badge="वैदिक आशीर्वाद – समृद्ध जीवन के लिए दिव्य आशीर्वाद!"
            />

            <PrimaryServicesBanner />
            <ServiceFeatureBoxes />
            <MinistriesCarousel />

            <ContactHeader />
            <ContactForm />
            <RegisterPriest />

            {/* <Footer /> */}
          </div>
        </div>
      </div>

      <ScrollToTop />
    </div>
  );
}
