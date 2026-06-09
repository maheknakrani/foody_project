import React, { useEffect } from 'react';
import { Route, Routes } from 'react-router-dom';
import Home from './Pages/Users/Home';
import AboutUs from './Pages/Users/AboutUs';
import ContactUs from './Pages/Users/ContactUs';
import BlogPage from './Pages/Users/BlogPage';
import TestimonialPage from './Pages/Users/TestimonialPage';
import ErrorPage from './Pages/Users/ErrorPage';
import ProductsPage from './Pages/Users/ProductsPage';
import FeaturesPage from './Pages/Users/FeaturesPage';
import Login from './Pages/Login';
import Register from './Pages/Register';
import 'bootstrap-icons/font/bootstrap-icons.css';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import PublicRoutes from './Routes/PublicRoutes';
import PrivateRoutes from './Routes/PrivateRoutes';
import { ROLES } from './Constant/CommonConstant';
import DashBoard from './Pages/Admin/DashBoard';
import { ADMIN_ROUTE, AUTH_ROUTE, USER_ROUTE } from './Constant/RouteConstant';
// import { createAdmin } from './helper/AuthHelper';
import UserLayouts from './layouts/UserLayouts';
import AdminLayouts from './layouts/AdminLayouts';
import UserList from './Pages/Admin/UserList';
import UserUpdate from './Pages/Admin/UserUpdate';
import ProductList from './Pages/Admin/product/ProductList';
import ProductForm from './Pages/Admin/product/ProductForm';
import ProductUpdate from './Pages/Admin/product/ProductUpdate';
import { useDispatch } from 'react-redux';
import { getAuth } from './redux/Slice/userSlice';
import About from './Components/About';

// import 'bootstrap/dist/css/bootstrap.min.css';
// import 'bootstrap/dist/js/bootstrap.bundle.min.js';

function App(props) {

  const dispatch = useDispatch();   // ✅ hook at top level

  useEffect(() => {
    // createAdmin();

    // dispatch(getAuth());   // ✅ correct usage

    if (window.WOW) {
      new window.WOW({ mobile: false }).init();
    }
  }, []); 

  return (
    <div>
            <ToastContainer />
      {/* <Routes>
      <Route path='/' element={<Login />} />
      <Route path='/register' element={<Register/>} />
        <Route path='/home' element={<Home />} />
        <Route path='/about-us' element={<AboutUs />} />
        <Route path='/products' element={<ProductsPage />} />
        <Route path='/contact-us' element={<ContactUs />} />
        <Route path='/blog' element={<BlogPage />} />
        <Route path='/features' element={<FeaturesPage />} />
        <Route path='/testinomial' element={<TestimonialPage />} />
        <Route path='/error' element={<ErrorPage />} />
        <Route path='/*' element={<ErrorPage />} />

        
      </Routes> */}



      <Routes>

        <Route element={<PublicRoutes />}>
          <Route path={AUTH_ROUTE.LOGIN} element={<Login />} />
          <Route path={AUTH_ROUTE.REGISTER} element={<Register />} />
          <Route path={AUTH_ROUTE.ERROR} element={<ErrorPage />} />
        </Route>

        <Route element={<PrivateRoutes role={ROLES.USER} />}>
        <Route element={<UserLayouts/>}>
        
          <Route path={USER_ROUTE.HOME} element={<Home/>} />
          <Route path={USER_ROUTE.ABOUTUS} element={<About />} />
          <Route path={USER_ROUTE.PRODUCTS} element={<ProductsPage />} />
          <Route path={USER_ROUTE.CONTACTUS} element={<ContactUs />} />
          <Route path={USER_ROUTE.BLOG} element={<BlogPage />} />
          <Route path={USER_ROUTE.FEATURES} element={<FeaturesPage />} />
          <Route path={USER_ROUTE.TESTIMONIALS} element={<TestimonialPage />} />
          </Route>
        </Route>

        <Route element={<PrivateRoutes role={ROLES.ADMIN} />}>
        <Route element={<AdminLayouts/>}>
          <Route path={ADMIN_ROUTE.DASHBOARD} element={<DashBoard />} />
          <Route path={ADMIN_ROUTE.USERLIST} element={<UserList />} />
          <Route path={ADMIN_ROUTE.UPDATEUSER} element={<UserUpdate />} />
          <Route path={ADMIN_ROUTE.PRODUCT_LIST} element={<ProductList/>} />
            <Route path={ADMIN_ROUTE.PRODUCT_ADD} element={<ProductForm />} />
            <Route path={ADMIN_ROUTE.PRODUCT_UPDATE} element={<ProductUpdate />} />

          </Route>
        </Route>

        <Route path="/*" element={<ErrorPage />} />

      </Routes>
      
    </div>
  );
}

export default App;