const IMG_BASE = "https://pswebservice.pujaservices.com//ImageFolder/PujaLatest/Assets/images";

export default function PrimaryServicesBanner() {
  return (
    <section
      className="contact-form-section typo-white section-bg-img o-visible pad-top-80 pad-bottom-200"
      style={{ marginTop: "95px", backgroundPosition: "top" }}
      data-bg={`${IMG_BASE}/bg/bg-5.jpg`}
    >
      <div className="shape-bottom" data-negative="false">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 283.5 27.8" preserveAspectRatio="none">
          <path
            className="shape-fill"
            d="M283.5,9.7c0,0-7.3,4.3-14,4.6c-6.8,0.3-12.6,0-20.9-1.5c-11.3-2-33.1-10.1-44.7-5.7 s-12.1,4.6-18,7.4c-6.6,3.2-20,9.6-36.6,9.3C131.6,23.5,99.5,7.2,86.3,8c-1.4,0.1-6.6,0.8-10.5,2c-3.8,1.2-9.4,3.8-17,4.7 c-3.2,0.4-8.3,1.1-14.2,0.9c-1.5-0.1-6.3-0.4-12-1.6c-5.7-1.2-11-3.1-15.8-3.7C6.5,9.2,0,10.8,0,10.8V0h283.5V9.7z"
          ></path>
        </svg>
      </div>

      <div className="container">
        <div className="row get-quote-2 mb-3 align-items-center">
          <div className="col-md-10 pe-md-5">
            <div className="title-wrap mb-5 mb-md-0">
              <div className="section-title typo-white mb-0">
                <span className="sub-title theme-color text-uppercase">
                  हमारी प्रमुख सेवाएँ
                </span>

                <h2 className="section-title margin-top-5 mb-4">
                  ऑनलाइन पूजा बुक करें, अनुभवी पंडितों से जुड़ें, मंदिर दर्शन करें और
                  अपने प्रियजनों को दिव्य आशीर्वाद का उपहार दें।
                </h2>
              </div>
            </div>
          </div>

          <div className="col-md-2">
            <div className="video-wrap wrap-stretch relative mb-5 mb-md-0">
              <div className="video-wrap-details">
                <div className="video-play-btn text-center">
                  <div className="video-icon">
                    <a
                      className="popup-youtube box-shadow1"
                      href="https://www.youtube.com/watch?v=VtPG5hZcOyE"
                    >
                      <i className="fa fa-play"></i>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}