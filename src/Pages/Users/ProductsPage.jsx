import React from 'react';
import Header from '../../Components/Header';
import Footer from '../../Components/Footer';
import Product from '../../Components/Product';
import FirmVisit from '../../Components/FirmVisit';
import Testinomials from '../../Components/Testinomials';

function ProductsPage(props) {
    return (
        <>
        <Header/>
             <div
        class="container-fluid page-header mb-5 wow fadeIn"
        data-wow-delay="0.1s"
      >
        <div class="container">
          <h1 class="display-3 mb-3 animated slideInDown">Products</h1>
          <nav aria-label="breadcrumb animated slideInDown">
            <ol class="breadcrumb mb-0">
              <li class="breadcrumb-item">
                <a class="text-body" href="#">
                  Home
                </a>
              </li>
              <li class="breadcrumb-item">
                <a class="text-body" href="#">
                  Pages
                </a>
              </li>
              <li class="breadcrumb-item text-dark active" aria-current="page">
                Products
              </li>
            </ol>
          </nav>
        </div>
      </div>
      {/* Page Header End  */}
      <Product/>
       <FirmVisit />
      <Testinomials />
      <Footer/>
        </>
    );
}

export default ProductsPage;