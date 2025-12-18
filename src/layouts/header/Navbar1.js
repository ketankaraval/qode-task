import React from 'react';
// import { Link } from 'react-router-dom';
// import { Navbar, NavbarToggler, Collapse, Button, Nav, NavbarText, NavbarBrand } from 'reactstrap';
// import { useSelector } from 'react-redux';
// import Logo from '../logo/Logo';
import '../../views/Web/app.css';
import logo from '../../assets/images/logos/logo.png';

function NavbarWeb() {
  // const [isOpen, setIsOpen] = React.useState(false);
  // const [collapsed, setCollapsed] = useState(true);
  // const toggleNavbar = () => setCollapsed(!collapsed);
  // const topbarColor = useSelector((state) => state.customizer.topbarBg);
  return (
    <header className="site-header header-seven header-app header_trans-fixed" data-top="992">
      <div className="container">
        <div className="header-inner">
          <div className="toggle-menu">
            <span className="bar"></span>
            <span className="bar"></span>
            <span className="bar"></span>
          </div>
          <div className="site-mobile-logo">
            <a href="/" className="logo">
              <img src={logo} alt="site logo" className="main-logo" />
              <img src={logo} alt="site logo" className="sticky-logo" />
            </a>
          </div>
          <nav className="site-nav">
            <div className="close-menu">
              <span>Close</span>
              <i className="ei ei-icon_close"></i>
            </div>
            <div className="site-logo">
              <a href="/" className="logo">
                <img src={logo} alt="site logo" className="main-logo" />
                <img src={logo} alt="site logo" className="sticky-logo" />
              </a>
            </div>
            <div className="menu-wrapper" data-top="992">
              <ul className="site-main-menu nav-three">
                <li>
                  <a href="/">Home</a>
                  <ul className="sub-menu">
                    <li>
                      <a href="./OurAdvantages">Our Advantage</a>
                    </li>
                    <li>
                      <a href="./OurPartner">Our Partner</a>
                    </li>

                    <li>
                      <a href="./NewsAndUpdate">News & Update</a>
                    </li>
                  </ul>
                </li>
                <li>
                  <a href="#">About</a>
                  <ul className="sub-menu">
                    <li>
                      <a href="./About">About</a>
                    </li>
                    <li>
                      <a href="./OurJourney">Our Journey</a>
                    </li>
                    <li>
                      <a href="./OurMission">Mission</a>
                    </li>
                    <li>
                      <a href="/OurVision">Vision</a>
                    </li>
                  </ul>
                </li>
                <li className="menu-item-has-children">
                  <a href="#">Services</a>
                  <ul className="sub-menu">
                    <li>
                      <a href="#">NSDL Bank CSP</a>
                    </li>
                    <li>
                      <a href="#">Banking Service</a>
                    </li>
                    <li>
                      <a href="#">Payment Service</a>
                    </li>
                    <li>
                      <a href="#">E-Gov</a>
                    </li>
                    <li>
                      <a href="#">Tour & Travels</a>
                    </li>
                    <li>
                      <a href="#">Insurance</a>
                    </li>
                    <li>
                      <a href="#">Lending</a>
                    </li>
                    <li>
                      <a href="#">Investment</a>
                    </li>
                  </ul>
                </li>
                <li>
                  <a href="./BusinessWithUs">Business With Us</a>
                </li>
                <li>
                  <a href="./InMedia">In Media</a>
                </li>
                <li>
                  <a href="./Blog">Blog</a>
                </li>
                <li>
                  <a href="./Contact">Contact</a>
                </li>
              </ul>
            </div>
            <div className="nav-right">
              <div className="btn1">
                <a href="./Login">Login</a>
              </div>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}

export default NavbarWeb;
