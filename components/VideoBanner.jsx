const IMG_BASE = "https://pswebservice.pujaservices.com//ImageFolder/PujaLatest/Assets/images";

export default function VideoBanner() {
  return (
    <section style={{paddingTop:"40px", paddingBottom:"20px"}} id="get-quote-section" className="get-quote-section pad-none pad-bottom-md-none">
      <div className="container">
        <div
          className="div-bg-img b-radius-8 pad-top-50 pad-bottom-45 pe-5 pe-lg-0 ps-lg-0 ps-5"
          data-bg={`${IMG_BASE}/bg/bg-1.jpg`}
        >
          <div className="row get-quote-2">
            <div className="col-lg-2 pe-lg-0 pb-4 pb-lg-0">
              <div className="video-wrap wrap-stretch relative">
                <div className="video-wrap-details">
                  <div className="video-play-btn text-center">
                    <div className="video-icon">
                      <a
                        className="popup-youtube box-shadow1"
                        href="https://www.youtube.com/embed/7yRETV4WeXU?si=_OIj3vbdVP72R9WA"
                      >
                        <i className="ti-control-play"></i>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>


           

     <div className="col-lg-10 ps-lg-0 pe-lg-5 d-flex align-items-center">
  <div className="title-wrap mb-0 w-100">
    <div className="section-title typo-white mb-0">
      <h2 className="title mb-0">
        &ldquo; सनातन आध्यात्म का सार जानें– देखें, सीखें और सदैव पूजा से सीखें और सदा जुड़े रहें &ldquo;
      </h2>
    </div>
  </div>
</div>
          </div>
        </div>
      </div>
    </section>
  );
}
