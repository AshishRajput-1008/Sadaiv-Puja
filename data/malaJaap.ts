// Adjust these import paths to your actual mala/jaap image files.
import p1 from "@/public/ImageFolder/PujaLatest/Assets/images/pujaImg/durga sanchadi jaap.jpg";
import p2 from "@/public/ImageFolder/PujaLatest/Assets/images/pujaImg/mahamitrunjayjaap.jpg";
import p3 from "@/public/ImageFolder/PujaLatest/Assets/images/pujaImg/gaytri jaap.jpg";
import p4 from "@/public/ImageFolder/PujaLatest/Assets/images/pujaImg/navgarah jaap.jpg";
import p5 from "@/public/ImageFolder/PujaLatest/Assets/images/pujaImg/akhand jaap.jpg";

import { PujaItem } from "./pujas";

export const malaJaapList: PujaItem[] = [
  {
    id: 101,
    image: p1,
    category: "दुर्गा शतचंडी जाप",
    titleEn: "Durga Shatchandi Jaap",
    title: "दुर्गा शतचंडी जाप",
    excerpt:
      "दुर्गा शतचंडी जाप मां दुर्गा को समर्पित है, जो सभी बाधाओं को दूर कर सुख, समृद्धि व सुरक्षा प्रदान करता है।",
    price: 8000,
    type: "jaap",
  },
  {
    id: 102,
    image: p2,
    category: "महामृत्युंजय जाप",
    titleEn: "Mahamrityunjaya Jaap",
    title: "महामृत्युंजय जाप",
    excerpt:
      "महामृत्युंजय जाप भगवान शिव को समर्पित है, जो रोग, भय एवं अकाल मृत्यु से रक्षा कर दीर्घायु प्रदान करता है।",
    price: 3000,
    type: "jaap",
  },
  {
    id: 103,
    image: p3,
    category: "गायत्री मंत्र जाप",
    titleEn: "Gayatri Mantra Jaap",
    title: "गायत्री मंत्र जाप",
    excerpt:
      "गायत्री मंत्र जाप बुद्धि, तेज एवं आध्यात्मिक उन्नति प्रदान करने वाला वेदों का सर्वश्रेष्ठ मंत्र जाप है।",
    price: 3000,
    type: "jaap",
  },
  {
    id: 104,
    image: p4,
    category: "नवग्रह जाप",
    titleEn: "Navgraha Jaap",
    title: "नवग्रह जाप",
    excerpt:
      "नवग्रह जाप नौ ग्रहों को शांत कर उनके अशुभ प्रभाव को दूर करता है और जीवन में सुख-समृद्धि लाता है।",
    price: 5200,
    type: "jaap",
  },
  {
    id: 105,
    image: p5,
    category: "अखंड जाप",
    titleEn: "Akhand Jaap",
    title: "अखंड जाप",
    excerpt:
      "अखंड जाप निरंतर रूप से किया जाने वाला जाप है, जो संकल्प सिद्धि एवं मनोकामना पूर्ति हेतु किया जाता है।",
    price: 5200,
    type: "jaap",
  },
];