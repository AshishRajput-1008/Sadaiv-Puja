import type { PujaItem } from "@/data/pujas"; // apna sahi import path yahan check kar lein

// ---------------------------------------------------------------------------
// यह अस्थायी (temporary) मॉक/स्टैटिक डेटा है — पुरानी पूजा, हवन और मालाजाप
// सेवाओं को दिखाने के लिए। असली images, price, aur wording baad me update
// kar sakte hain. Image ke liye abhi placeholder string di gayi hai —
// jaise hi aapke paas asli image files ho, upar import karke lagayein.
// ---------------------------------------------------------------------------

import o1 from "@/public/ImageFolder/PujaLatest/Assets/images/old puja image/satyanaryan puja.png";
import o2 from "@/public/ImageFolder/PujaLatest/Assets/images/old puja image/havan.png";
import o3 from "@/public/ImageFolder/PujaLatest/Assets/images/old puja image/om shiv havan.png";
import o4 from "@/public/ImageFolder/PujaLatest/Assets/images/old puja image/shri shiv puja.png";
import o5 from "@/public/ImageFolder/PujaLatest/Assets/images/old puja image/gaytari ji pooja.png";
import o6 from "@/public/ImageFolder/PujaLatest/Assets/images/old puja image/shri hanuman puja.png";

export const oldPujaHavanList: PujaItem[] = [
  // ---------------- पुरानी पूजा ----------------
  {
    id: 101,
    image: o1,
    category: "धर्म / पूजा-पाठ, ग्रह शांति",
    titleEn: "Satyanarayan Puja",
    title: "सत्यनारायण पूजा",
    excerpt:
      "सत्यनारायण पूजा भगवान विष्णु को समर्पित है, जो घर में सुख-समृद्धि व मनोकामना पूर्ति हेतु की जाती है।",
    price: 4001,
    type: "puja",
  },

  // ---------------- पुराना हवन ----------------
  {
    id: 102,
    image: o2,
    category: "हवन / यज्ञ, ग्रह दोष निवारण",
    titleEn: "Rudra Havan",
    title: "रुद्र हवन",
    excerpt:
      "रुद्र हवन भगवान शिव को समर्पित शक्तिशाली अनुष्ठान है, जो कष्टों के निवारण व सकारात्मक ऊर्जा हेतु किया जाता है।",
    price: 9001,
    type: "puja",
  },
  {
    id: 103,
    image: o3,
    category: "ज्योतिष, हवन / यज्ञ, ग्रह शांति",
    titleEn: "Navgrah Havan",
    title: "नवग्रह हवन",
    excerpt:
      "नवग्रह हवन कुंडली में ग्रहों की अशुभ स्थिति को शांत कर जीवन में सुख-शांति लाने के लिए किया जाता है।",
    price: 7501,
    type: "puja",
  },

  // ---------------- पुरानी मालाजाप ----------------
  {
    id: 104,
    image: o4,
    category: "मालाजाप, रोग निवारण, दीर्घायु",
    titleEn: "Mahamrityunjay Jaap",
    title: "महामृत्युंजय मालाजाप",
    excerpt:
      "महामृत्युंजय जाप भगवान शिव की आराधना है, जो स्वास्थ्य लाभ, दीर्घायु व अकाल मृत्यु के भय से रक्षा हेतु किया जाता है।",
    price: 5001,
    type: "jaap",
  },
  {
    id: 105,
    image: o5,
    category: "मालाजाप, विद्या, बुद्धि वृद्धि",
    titleEn: "Gayatri Jaap",
    title: "गायत्री मालाजाप",
    excerpt:
      "गायत्री मंत्र जाप बुद्धि, ज्ञान व आत्मिक शुद्धि प्रदान करता है और जीवन में सकारात्मकता लाता है।",
    price: 3501,
    type: "jaap",
  },
  {
    id: 106,
    image: o6,
    category: "मालाजाप, संकट निवारण, बल-बुद्धि",
    titleEn: "Hanuman Chalisa Jaap",
    title: "हनुमान चालीसा मालाजाप",
    excerpt:
      "हनुमान चालीसा जाप संकटों के नाश, भय मुक्ति व बल-बुद्धि की प्राप्ति हेतु किया जाने वाला अत्यंत प्रभावशाली जाप है।",
    price: 3001,
    type: "jaap",
  },
];