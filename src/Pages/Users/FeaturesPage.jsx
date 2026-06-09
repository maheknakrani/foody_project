import React from 'react';
import Feature from '../../Components/Feature';
import Footer from '../../Components/Footer';
import Header from '../../Components/Header';

function FeaturesPage(props) {
    return (
            <>
      <Header />

        {/* Page Header Start */}
        <div
            className="container-fluid page-header mb-5 wow fadeIn"
            data-wow-delay="0.1s"
        >
            <div className="container">
            <h1 className="display-3 mb-3 animated slideInDown">Features</h1>
            <nav aria-label="breadcrumb animated slideInDown">
                <ol className="breadcrumb mb-0">
                <li className="breadcrumb-item">
                    <a className="text-body" href="#">
                    Home
                    </a>
                </li>
                <li className="breadcrumb-item">
                    <a className="text-body" href="#">
                    Pages
                    </a>
                </li>
                <li
                    className="breadcrumb-item text-dark active"
                    aria-current="page"
                >
                    Features
                </li>
                </ol>
            </nav>
            </div>
        </div>
        {/* Page Header End */}

        <Feature />

      <Footer />
    </>
    );
}

export default FeaturesPage;