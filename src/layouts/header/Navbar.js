import React from // , {useState}
'react';
import { Link } from 'react-router-dom';
// import { Navbar, NavbarToggler, Collapse, Button, Nav, NavbarText, NavbarBrand } from 'reactstrap';
// import { useSelector } from 'react-redux';
import Logo from '../../assets/images/logos/logo.png';
import '../../views/Web/app.css';
// import logo from '../../assets/images/logos/logo.png';

function NavbarWeb() {
  // const [isMenuOpen, setIsMenuOpen] = useState(false);

  // const toggleMenu = () => {
  //   setIsMenuOpen(!isMenuOpen);
  // };
  // const [isOpen, setIsOpen] = React.useState(false);
  // const [collapsed, setCollapsed] = useState(true);
  // const toggleNavbar = () => setCollapsed(!collapsed);
  // const topbarColor = useSelector((state) => state.customizer.topbarBg);

  return (
    <>
      <header>
        <div
          className="header__area header-box-plr-5-245 header__padding-5 header__style-5 header__sticky header-sticky-blur"
          id="header-sticky"
        >
          <div className="header__gradient-bg" />
          <div className="header__top-5">
            <div className="mega-menu-wrapper p-relative">
              <div className="container-fluid">
                <div className="row align-items-center">
                  <div className="col-xxl-2 col-xl-2 col-lg-3 col-md-6 col-6">
                    <div className="logo">
                      <a href="index.html">
                        <img src={Logo} alt="" />
                      </a>
                    </div>
                  </div>
                  <div className="col-xl-6 col-lg-7 d-none d-lg-block">
                    <div className="main-menu main-menu-5 main-menu-ff-space">
                      <nav id="mobile-menu">
                        <ul>
                          <li>
                            <Link to='/'>Home</Link>
                          </li>
                          <li>
                            <Link to="/about">About Us</Link>
                          </li>
                          <li>
                            <Link to="/services">Services</Link>
                          </li>
                          <li>
                            <Link to="/PartnerWithUs">Partner With Us</Link>
                          </li>
                          <li>
                            <Link to="/Career">Career</Link>
                          </li>
                          <li>
                            <Link to="/contact">Contact Us</Link>
                          </li>
                        </ul>
                      </nav>
                      {/* for wp */}
                      <div className="header__hamburger ml-50 d-none">
                        <button type="button" className="hamburger-btn offcanvas-open-btn">
                          <span />
                          <span />
                          <span />
                        </button>
                      </div>
                    </div>
                  </div>
                  <div className="col-xl-4 col-lg-2 col-md-6 col-6">
                    <div className="header__right-5 d-flex align-items-center justify-content-end">
                      <div className="header__call d-none d-xl-flex align-items-center">
                        <div className="header__call-icon">
                          <span>
                            <svg
                              width={26}
                              height={26}
                              viewBox="0 0 26 26"
                              fill="none"
                              xmlns="http://www.w3.org/2000/svg"
                            >
                              <path
                                d="M24.964 20.596C24.964 21.028 24.868 21.472 24.664 21.904C24.46 22.336 24.196 22.744 23.848 23.128C23.26 23.776 22.612 24.244 21.88 24.544C21.16 24.844 20.38 25 19.54 25C18.316 25 17.008 24.712 15.628 24.124C14.248 23.536 12.868 22.744 11.5 21.748C10.12 20.74 8.812 19.624 7.564 18.388C6.328 17.14 5.212 15.832 4.216 14.464C3.232 13.096 2.44 11.728 1.864 10.372C1.288 9.004 1 7.696 1 6.448C1 5.632 1.144 4.852 1.432 4.132C1.72 3.4 2.176 2.728 2.812 2.128C3.58 1.372 4.42 1 5.308 1C5.644 1 5.98 1.072 6.28 1.216C6.592 1.36 6.868 1.576 7.084 1.888L9.868 5.812C10.084 6.112 10.24 6.388 10.348 6.652C10.456 6.904 10.516 7.156 10.516 7.384C10.516 7.672 10.432 7.96 10.264 8.236C10.108 8.512 9.88 8.8 9.592 9.088L8.68 10.036C8.548 10.168 8.488 10.324 8.488 10.516C8.488 10.612 8.5 10.696 8.524 10.792C8.56 10.888 8.596 10.96 8.62 11.032C8.836 11.428 9.208 11.944 9.736 12.568C10.276 13.192 10.852 13.828 11.476 14.464C12.124 15.1 12.748 15.688 13.384 16.228C14.008 16.756 14.524 17.116 14.932 17.332C14.992 17.356 15.064 17.392 15.148 17.428C15.244 17.464 15.34 17.476 15.448 17.476C15.652 17.476 15.808 17.404 15.94 17.272L16.852 16.372C17.152 16.072 17.44 15.844 17.716 15.7C17.992 15.532 18.268 15.448 18.568 15.448C18.796 15.448 19.036 15.496 19.3 15.604C19.564 15.712 19.84 15.868 20.14 16.072L24.112 18.892C24.424 19.108 24.64 19.36 24.772 19.66C24.892 19.96 24.964 20.26 24.964 20.596Z"
                                stroke="currentColor"
                                strokeWidth="1.5"
                                strokeMiterlimit={10}
                              />
                              <path
                                d="M20.7996 9.4C20.7996 8.68 20.2356 7.576 19.3956 6.676C18.6276 5.848 17.6076 5.2 16.5996 5.2"
                                stroke="currentColor"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                              <path
                                d="M24.9996 9.4C24.9996 4.756 21.2436 1 16.5996 1"
                                stroke="currentColor"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          </span>
                        </div>
                        <div className="header__call-content">
                          <p>Contact Us</p>
                          <h4>
                            <a href="tel:9898989898">9898989898</a>
                          </h4>
                        </div>
                      </div>
                      <div className="header__btn-5 d-none d-xl-block ml-30">
                        <Link to='/Login' className="tp-btn-orange">
                          Login
                        </Link>
                      </div>
                      <div className="header__hamburger header__hamburger-5 ml-50 d-xl-none">
                        <button
                          type="button"
                          className="hamburger-btn hamburger-btn-blue hamburger-btn-black offcanvas-open-btn"
                        >
                          <span />
                          <span />
                          <span />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>
      <div className="offcanvas__area offcanvas__area-5">
        <div className="offcanvas__wrapper offcanvas__wrapper-5">
          <div className="offcanvas__shape">
            <img
              className="offcanvas__shape-3"
              src="assets/img/shape/offcanvas-shape-3.png"
              alt=""
            />
          </div>
          <div className="offcanvas__close">
            <button className="offcanvas__close-btn offcanvas__close-btn-5 offcanvas-close-btn" type='button'>
              <svg
                width={18}
                height={18}
                viewBox="0 0 18 18"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M17 1L1 17"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M1 1L17 17"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
          <div className="offcanvas__content">
            <div className="offcanvas__top mb-40 d-flex justify-content-between align-items-center">
              <div className="offcanvas__logo logo">
                <a href="index.html">
                  <img src="assets/img/logo.png" alt="logo" />
                </a>
              </div>
            </div>
            <div className="mobile-menu fix mb-40" />
            <div className="offcanvas__menu offcanvas__menu-5 offcanvas__menu-ff-inter d-none d-lg-block">
              <nav>
                <ul>
                  <li>
                    <a href="index.html">Home</a>
                  </li>
                  <li>
                    <a href="about.html">About Us</a>
                  </li>
                  <li>
                    <a href="services.html">Services</a>
                  </li>
                  <li>
                    <a href="partner.html">Partner With Us</a>
                  </li>
                  <li>
                    <a href="career.html">Career</a>
                  </li>
                  <li>
                    <a href="contact.html">Contact Us</a>
                  </li>
                </ul>
              </nav>
            </div>
            <div className="offcanvas__btn-5 mb-60">
              <a href="#" className="tp-btn-offcanvas-blue">
                Login
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default NavbarWeb;
