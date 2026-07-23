import p1 from "@/public/ImageFolder/PujaLatest/Assets/images/pujaImg/yogni ekkadashi.jpg";
import p2 from "@/public/ImageFolder/PujaLatest/Assets/images/pujaImg/bussiness growth havan.jpg";
import p3 from "@/public/ImageFolder/PujaLatest/Assets/images/pujaImg/vastu dosh.jpg";
import p4 from "@/public/ImageFolder/PujaLatest/Assets/images/pujaImg/grah santi havan.jpg";
import p5 from "@/public/ImageFolder/PujaLatest/Assets/images/pujaImg/evil energy.jpg";
import p6 from "@/public/ImageFolder/PujaLatest/Assets/images/pujaImg/enimeies destuction.jpg";

export type PujaItem = {
  id: number;
  image: unknown;
  category: string;
  titleEn: string;
  title: string;
  excerpt: string;
  price: number;
  // Routing key for the detail page: /puja-detail?type=...&id=...
  // Not the same thing as `category` above (that's just descriptive label text).
  type: "puja" | "jaap" | "daan";
};

export const pujaHavanList: PujaItem[] = [
  {
    id: 1,
    image: p1,
    category: "योगिनी एकादशी पूजा 2026",
    titleEn: "Yogini Ekadashi Puja ",
    title: "योगिनी एकादशी 2026 पूजा बुकिंग",
    excerpt:
      "योगिनी एकादशी व्रत भगवान विष्णु को समर्पित है, जिससे समस्त पाप व कष्ट दूर होकर मोक्ष की प्राप्ति होती है।",
    price: 5001,
    type: "puja",
  },
  {
    id: 2,
    image: p2,
    category: "ज्योतिष, पूजा-विधि, हवन / यज्ञ, व्यापार धन वृद्धि",
    titleEn: "Business Growth Havan",
    title: "व्यापार वृद्धि हवन",
    excerpt:
      "व्यापार वृद्धि हवन वैदिक अनुष्ठान है, जिसमें मां लक्ष्मी व कुबेर की पूजा कर धन-समृद्धि प्राप्त की जाती है।",
    price: 8001,
    type: "puja",
  },
  {
    id: 3,
    image: p3,
    category: "वास्तु दोष निवारण हवन",
    titleEn: "Vastu Dosh Nivaran",
    title: "वास्तु दोष निवारण हवन",
    excerpt:
      "घर या ऑफिस के वास्तु दोष दूर करने व नकारात्मक ऊर्जा समाप्त करने हेतु यह वैदिक हवन किया जाता है।",
    price: 5501,
    type: "puja",
  },
  {
    id: 4,
    image: p4,
    category: "धर्म / पूजा-पाठ, गृह शांति, हवन / यज्ञ, वास्तु",
    titleEn: "Griha shanti havan",
    title: "गृह शांति हवन",
    excerpt:
      "यह हवन घर में सुख-शांति व सकारात्मक ऊर्जा हेतु तथा नए घर में प्रवेश के समय भी किया जाता है।",
    price: 11001,
    type: "puja",
  },
  {
    id: 5,
    image: p5,
    category: "नकारात्मक ऊर्जा से सुरक्षा एवं आभा शुद्धि",
    titleEn: "Evil Energy & Aura Cleansing Puja",
    title: "दुष्ट ऊर्जा और आभा शुद्धि पूजा",
    excerpt:
      "बगलामुखी हवन नकारात्मक ऊर्जा से सुरक्षा प्रदान कर आभा शुद्धि हेतु किया जाने वाला शक्तिशाली अनुष्ठान है।",
    price: 6001,
    type: "puja",
  },
  {
    id: 6,
    image: p6,
    category: "शत्रुओं पर विजय व नकारात्मक शक्तियों के नाश के लिए",
    titleEn: "Special havan for enemy destruction",
    title: "शत्रु नाश एवं वाक् सिद्धि हवन",
    excerpt:
      "बगलामुखी हवन शत्रु नाश एवं वाक् सिद्धि हेतु किया जाने वाला विशेष व अत्यंत प्रभावशाली वैदिक अनुष्ठान है।",
    price: 11001,
    type: "puja",
  },
];