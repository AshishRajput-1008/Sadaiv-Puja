import Link from "next/link";

const IMG_BASE = "https://pswebservice.pujaservices.com//ImageFolder/PujaLatest/Assets/images";

export default function RegisterPriest() {
  return (
    <section style={{paddingTop: "50px"}}   className="subscribe-form-section form-with-img">
      <div className="container">
        <div className="row">
          <div className="col-lg-6 p0">
            <div style={{paddingBottom: "23px"}}  className="subscribe-form-wrap bg-theme pad-60 section-bg-img">
            <div className="title-wrap margin-bottom-35">
  <div className="section-title typo-white">
    <h2 style={{ paddingBottom: "32px" }} className="section-title margin-top-5">
      पंडित के रूप में पंजीकरण करें
    </h2>
    <span className="border-bottom bg-white"></span>
  </div>

  <div className="pad-top-15">
    <p className="margin-bottom-20 typo-white">
      सदैव पूजा से जुड़कर अपनी वैदिक एवं धार्मिक सेवाएँ देश-विदेश के श्रद्धालुओं तक पहुँचाएँ। ऑनलाइन पूजा बुकिंग प्राप्त करें, अपनी पहचान बढ़ाएँ और अधिक से अधिक भक्तों की सेवा करने का अवसर पाएँ।
    </p>
  </div>
</div>

              <div className="input-group add-on">
                <div className="input-group-btn">
                  <Link href="/contact-us">
                    <button className="btn btn-default subscribe-btn bg-dark" type="button">
                      Register Now
                    </button>
                  </Link>
                </div>
              </div>
              <p className="subscribe-status-msg hide"></p>
            </div>
          </div>

          <div className="col-lg-6 p0">
            <div className="subscribe-img">
              <img className="img-fluid" src={`${IMG_BASE}/priest.jpg`} width="566" style={{ margin: 0 }} alt="Priest" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
