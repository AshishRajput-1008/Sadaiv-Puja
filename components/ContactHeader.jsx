const IMG_BASE = "https://pswebservice.pujaservices.com//ImageFolder/PujaLatest/Assets/images";

export default function ContactHeader() {
  return (
    <section
      className="contact-form-section typo-white section-bg-img o-visible pad-top-120 pad-bottom-190 pad-md-bottom-in"
      data-bg={`${IMG_BASE}/bg/bg-3.jpg`}
      style={{ backgroundPosition: "top" }}
    >
      <span className="theme-overlay"></span>
      <div className="shape-top" data-negative="false"></div>

      <div className="container">
        <div className="row mb-5 mb-md-0">
          <div className="offset-md-2 col-md-8">
            <div className="title-wrap text-center mb-5">
              <div className="section-title">
                <span className="sub-title theme-color text-uppercase">संपर्क करें</span>
                <h2 className="section-title margin-top-5">हमसे संपर्क कर अपनी आध्यात्मिक यात्रा प्रारंभ करें</h2>
                <span className="border-bottom center"></span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="shape-bottom" data-negative="false">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 100" preserveAspectRatio="none">
          <path className="shape-fill" d="M500,98.9L0,6.1V0h1000v6.1L500,98.9z"></path>
        </svg>
      </div>
    </section>
  );
}
