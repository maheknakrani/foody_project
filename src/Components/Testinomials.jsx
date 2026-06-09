import React, { useEffect } from "react";
import $ from "jquery";
import { Carousel } from "bootstrap";


function Testinomials(props) {
  useEffect(() => {
    window.$ = window.jQuery = $;

    import("owl.carousel").then(() => {

        const carousel = $(".testimonial-carousel");

        if (carousel.length && !carousel.hasClass("owl-loaded")) {
            carousel.owlCarousel({
                autoplay: true,
                smartSpeed: 1000,
                margin: 25,
                loop: true,
                center: true,
                dots: false,
                nav: true,
                navText: [
                    '<i class="bi bi-chevron-left"></i>',
                    '<i class="bi bi-chevron-right"></i>'
                ],
                responsive: {
                    0: { items: 1 },
                    768: { items: 2 },
                    992: { items: 3 }
                }
            });
        }

    });

    return () => {
        $(".testimonial-carousel").trigger("destroy.owl.carousel");
    };

}, []);
  return (
    <> 
      <div className="container-fluid bg-light bg-icon py-6 mb-5">
        <div className="container">
          <div
            className="section-header text-center mx-auto mb-5 wow fadeInUp"
            data-wow-delay="0.1s"
            style={{ maxWidth: 500 }}
          >
            <h1 className="display-5 mb-3">Customer Review</h1>
            <p>
              Tempor ut dolore lorem kasd vero ipsum sit eirmod sit. Ipsum diam
              justo sed rebum vero dolor duo.
            </p>
          </div>
          <div
            className="owl-carousel testimonial-carousel wow fadeInUp"
            data-wow-delay="0.1s"
          >
            <div className="testimonial-item position-relative bg-white p-5 mt-4">
              <i className="fa fa-quote-left fa-3x text-primary position-absolute top-0 start-0 mt-n4 ms-5" />
              <p className="mb-4">
                Tempor erat elitr rebum at clita. Diam dolor diam ipsum sit diam
                amet diam et eos. Clita erat ipsum et lorem et sit.
              </p>
              <div className="d-flex align-items-center">
                <img
                  className="flex-shrink-0 rounded-circle"
                  src="./assets/images/testimonial-1.jpg"
                  alt
                />
                <div className="ms-3">
                  <h5 className="mb-1">Client Name</h5>
                  <span>Profession</span>
                </div>
              </div>
            </div>
            <div className="testimonial-item position-relative bg-white p-5 mt-4">
              <i className="fa fa-quote-left fa-3x text-primary position-absolute top-0 start-0 mt-n4 ms-5" />
              <p className="mb-4">
                Tempor erat elitr rebum at clita. Diam dolor diam ipsum sit diam
                amet diam et eos. Clita erat ipsum et lorem et sit.
              </p>
              <div className="d-flex align-items-center">
                <img
                  className="flex-shrink-0 rounded-circle"
                  src="./assets/images/testimonial-2.jpg"
                  alt
                />
                <div className="ms-3">
                  <h5 className="mb-1">Client Name</h5>
                  <span>Profession</span>
                </div>
              </div>
            </div>
            <div className="testimonial-item position-relative bg-white p-5 mt-4">
              <i className="fa fa-quote-left fa-3x text-primary position-absolute top-0 start-0 mt-n4 ms-5" />
              <p className="mb-4">
                Tempor erat elitr rebum at clita. Diam dolor diam ipsum sit diam
                amet diam et eos. Clita erat ipsum et lorem et sit.
              </p>
              <div className="d-flex align-items-center">
                <img
                  className="flex-shrink-0 rounded-circle"
                  src="./assets/images/testimonial-3.jpg"
                  alt
                />
                <div className="ms-3">
                  <h5 className="mb-1">Client Name</h5>
                  <span>Profession</span>
                </div>
              </div>
            </div>
            <div className="testimonial-item position-relative bg-white p-5 mt-4">
              <i className="fa fa-quote-left fa-3x text-primary position-absolute top-0 start-0 mt-n4 ms-5" />
              <p className="mb-4">
                Tempor erat elitr rebum at clita. Diam dolor diam ipsum sit diam
                amet diam et eos. Clita erat ipsum et lorem et sit.
              </p>
              <div className="d-flex align-items-center">
                <img
                  className="flex-shrink-0 rounded-circle"
                  src="./assets/images/testimonial-4.jpg"
                  alt
                />
                <div className="ms-3">
                  <h5 className="mb-1">Client Name</h5>
                  <span>Profession</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Testinomials;
