import Link from "next/link";
import Image from "next/image";

import { oldPujaHavanList } from "@/data/Oldpujadata"; // apna sahi import path yahan check kar lein

export default function OldPujaCarousel() {
  return (
    <section
      style={{ paddingTop: "40px", paddingBottom: "60px" }}
      id="old-puja-section"
      className="ministries-section pad-top-95 pad-bottom-90"
    >
      <div className="container">
        <div className="row">
          <div className="offset-md-2 col-md-8">
            <div className="title-wrap text-center">
              <div className="section-title">
                <span className="sub-title theme-color text-uppercase">
                  पुरानी सेवाएं
                </span>
                <h2 className="section-title margin-top-5">
                  हमारी पुरानी पूजा, हवन एवं मालाजाप सेवाएं
                </h2>
                <span className="border-bottom center"></span>
              </div>
            </div>
          </div>

          {/*
            Owl Carousel (owl.carousel.min.js, loaded in layout.jsx) will
            auto-initialize this element based on its data-* options.
          */}
          <div
            className="owl-carousel ministries-main-wrapper"
            data-loop="1"
            data-nav="1"
            data-dots="0"
            data-autoplay="0"
            data-autoplaypause="1"
            data-autoplaytime="5000"
            data-smartspeed="1000"
            data-margin="30"
            data-items="3"
            data-items-tab="2"
            data-items-mob="1"
          >
            {oldPujaHavanList.map((puja) => (
              <div className="item" key={puja.id}>
                <div className="ministries-box-style-2">
                  <div className="ministries-inner">
                    <div className="ministries-thumb">
                      <Image
                        className="img-fluid squared w-100"
                        src={puja.image}
                        width={360}
                        height={240}
                        alt={puja.title}
                      />
                    </div>
                    <div className="ministries-content pad-lr-30 pad-top-25 pad-bottom-30">
                      <div className="ministries-title">
                        <h4 className="text-center mb-0">
                          <span className="ministries-link">{puja.title}</span>
                        </h4>
                        <p className="mb-0 text-center">{puja.excerpt}</p>
                        <p className="mb-0 text-center">
                          <strong>₹{puja.price}</strong>
                        </p>
                        {/* <p className="mb-0 text-center">
                          <Link
                            href={`/puja-detail?type=${puja.type}&id=${puja.id}`}
                          >
                            विवरण देखें
                          </Link>
                        </p> */}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="button-section text-center">
            <Link className="btn btn-default" href="/All-Services" title="Learn More">
              सभी पुरानी सेवाएं देखें
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}