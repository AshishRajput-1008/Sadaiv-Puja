import Link from "next/link";

const IMG_BASE = "https://pswebservice.pujaservices.com//ImageFolder/PujaLatest/Assets/images";

const boxes = [
  {
    icon: "ti-desktop",
    bg: `${IMG_BASE}/bg/ft-bg1.jpg`,
    title: "पूजा, हवन एवं मालाजाप",
    desc: "श्रद्धालुओं को घर बैठे विधि-विधान से पूजा, हवन एवं मालाजाप सेवाओं से जोड़ना",
    href: "/All-Services",
  },
  {
    icon: "ti-layers-alt",
    bg: `${IMG_BASE}/bg/ft-bg2.jpg`,
    title: "पंडित से पूछें",
    desc: "अपनी शंकाओं का समाधान अनुभवी पंडितों से सीधे बातचीत करके पाएं",
    href: "/All-Services",
  },
  {
    icon: "ti-bell",
    bg: `${IMG_BASE}/bg/ft-bg3.jpg`,
    title: "दान सेवा",
    desc: (
      <>
        श्रद्धा और सेवा भाव के साथ
        <br /> जरूरतमंदों की मदद करें
      </>
    ),
    href: "/All-Services",
  },
];

export default function ServiceFeatureBoxes() {
  return (
    <section className="feature-section pad-none pad-bottom-40 broken-top-175 pad-bottom-md-none">
      <div className="container">
        <div className="row">
          {boxes.map((box, i) => (
            <div className={`col-lg-4 ${i < 2 ? "mb-4 mb-lg-0" : ""}`} key={box.title}>
              <div className="f-box-style-2 text-center">
                <div className="f-box-inner div-bg-img b-radius-20" data-bg={box.bg}>
                  <div className="feature-icon margin-bottom-15">
                    <i className={`${box.icon} theme-color`}></i>
                  </div>
                  <div className="feature-content mb-3">
                    <div className="feature-title">
                      <h5 className="margin-bottom-15">{box.title}</h5>
                    </div>
                    <p className="mb-0">{box.desc}</p>
                  </div>
                  <div className="feature-box-btn">
                    <Link href={box.href} className="btn btn-link">
                      और जानें
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}