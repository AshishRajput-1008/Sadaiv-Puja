// Adjust these import paths to your actual daan/seva image files.
import p1 from "@/public/ImageFolder/PujaLatest/Assets/images/pujaImg/gau-mata.jpeg";
import p2 from "@/public/ImageFolder/PujaLatest/Assets/images/pujaImg/anay-daan.jpeg";
import p3 from "@/public/ImageFolder/PujaLatest/Assets/images/pujaImg/vidhya-daan.jpeg";
import p4 from "@/public/ImageFolder/PujaLatest/Assets/images/pujaImg/samay-daan.jpeg";
import p5 from "@/public/ImageFolder/PujaLatest/Assets/images/pujaImg/jal daan.jpeg";

import { PujaItem } from "./pujas";

export const daanSevaList: PujaItem[] = [
  {
    id: 201,
    image: p1,
    category: "गौ सेवा",
    titleEn: "Gau Mata Seva",
    title: "गौ माता सेवा",
    excerpt:
      "बेसहारा और घायल गायों की देखभाल, चिकित्सा एवं आश्रय के लिए दिया जाने वाला दान, जो गौ सेवा को समर्पित है।",
    price: 501,
    type: "daan",
  },
  {
    id: 202,
    image: p2,
    category: "अन्न सेवा",
    titleEn: "Anna Daan Seva",
    title: "अन्न दान सेवा",
    excerpt:
      "भूखे बच्चों, वृद्धों और जरूरतमंद परिवारों को प्रतिदिन भोजन प्रदान करने के लिए किया जाने वाला अन्न दान।",
    price: 501,
    type: "daan",
  },
  {
    id: 203,
    image: p3,
    category: "शिक्षा दान",
    titleEn: "Vidya Daan",
    title: "विद्या दान",
    excerpt:
      "जरूरतमंद बच्चों की पढ़ाई का खर्च उठाकर उन्हें ज्ञान और शिक्षा का मार्ग प्रशस्त करने वाला विद्या दान।",
    price: 501,
    type: "daan",
  },
  {
    id: 204,
    image: p4,
    category: "समय एवं सेवा दान",
    titleEn: "Time & Service",
    title: "समय दान",
    excerpt:
      "वृद्धाश्रम, अनाथालय, अस्पताल या गौशाला में अपना समय व सेवा देकर समाज के कल्याण हेतु किया जाने वाला दान।",
    price: 501,
    type: "daan",
  },
  {
    id: 205,
    image: p5,
    category: "जल दान",
    titleEn: "Water Donation",
    title: "जल दान",
    excerpt:
      "प्यासे को पानी पिलाने और जल की समुचित व्यवस्था करने हेतु किया जाने वाला सबसे सरल व पुण्यदायी दान।",
    price: 501,
    type: "daan",
  },
];