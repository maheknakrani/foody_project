import React, { useEffect } from "react";
import Header from "../../Components/Header";
import Footer from "../../Components/Footer";
import { Carousel } from "bootstrap";
import About from "../../Components/About";
import Feature from "../../Components/Feature";
import Product from "../../Components/Product";
import FirmVisit from "../../Components/FirmVisit";
import Testinomials from "../../Components/Testinomials";
import Blog from "../../Components/Blog";

function Home(props) {
  // useEffect(() => {
  //       const $ = window.jQuery;
  //       if ($ && $.fn && $.fn.owlCarousel) {
  //           $('.owl-carousel').owlCarousel({
  //               animateOut: 'fadeOut',
  //               items: 1,
  //               loop: true,
  //               autoplay: true,
  //           });
  //       } else {
  //           console.warn('Owl Carousel is not loaded or jQuery is missing');
  //       }
  //   }, []);
//   useEffect(() => {
//   setTimeout(() => {
//     if (window.$ && window.$.fn.owlCarousel) {
//       window.$(".owl-carousel").owlCarousel({
//         loop: true,
//         margin: 20,
//         nav: false,
//         autoplay: true,
//         autoplayTimeout: 3000,
//         responsive: {
//           0: { items: 1 },
//           768: { items: 2 },
//           1024: { items: 3 }
//         }
//       });
//     }
//   }, 500);
// }, []);

 
  return (
    <>
      <Header />
      
      {/* Carousel Start */}
      <div
        className="container-fluid p-0 mb-5 wow fadeIn"
        data-wow-delay="0.1s"
      >
        <div
          id="header-carousel"
          className="carousel slide"
          data-bs-ride="carousel"
        >
          <div className="carousel-inner">
            <div className="carousel-item active">
              <img
                className="w-100"
                src="./assets/images/carousel-1.jpg"
                alt="Image"
              />
              <div className="carousel-caption">
                <div className="container">
                  <div className="row justify-content-start">
                    <div className="col-lg-7">
                      <h1 className="display-2 mb-5  animated slideInDown">
                        Organic Food Is Good For Health
                      </h1>
                      <a
                        href
                        className="btn btn-primary rounded-pill py-sm-3 px-sm-5"
                      >
                        Products
                      </a>
                      <a
                        href
                        className="btn btn-secondary rounded-pill py-sm-3 px-sm-5 ms-3"
                      >
                        Services
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="carousel-item">
              <img
                className="w-100"
                src="./assets/images/carousel-2.jpg"
                alt="Image"
              />
              <div className="carousel-caption">
                <div className="container">
                  <div className="row justify-content-start">
                    <div className="col-lg-7">
                      <h1 className="display-2 mb-5 animated slideInDown">
                        Natural Food Is Always Healthy
                      </h1>
                      <a
                        href
                        className="btn btn-primary rounded-pill py-sm-3 px-sm-5"
                      >
                        Products
                      </a>
                      <a
                        href
                        className="btn btn-secondary rounded-pill py-sm-3 px-sm-5 ms-3"
                      >
                        Services
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <button
            className="carousel-control-prev"
            type="button"
            data-bs-target="#header-carousel"
            data-bs-slide="prev"
          >
            <span className="carousel-control-prev-icon" aria-hidden="true" />
            <span className="visually-hidden">Previous</span>
          </button>
          <button
            className="carousel-control-next"
            type="button"
            data-bs-target="#header-carousel"
            data-bs-slide="next"
          >
            <span className="carousel-control-next-icon" aria-hidden="true" />
            <span className="visually-hidden">Next</span>
          </button>
        </div>
      </div>
      {/* Carousel End */}

      {/* About Start */}
      <About />
      {/* About End */}

      {/* Feature Start */}
      <Feature />
      {/* Feature End */}

      {/* Product Start */}
      <Product />
      {/* Product End */}

      {/* Firm Visit Start */}
      <FirmVisit />
      {/* Firm Visit End */}

      {/* Testimonial Start */}
      <Testinomials />
      {/* Testimonial End */}

      {/* Blog Start */}
      <Blog />
      {/* Blog End */}

      <Footer />
    </>
  );
}

export default Home;
