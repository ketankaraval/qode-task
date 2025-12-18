import React from 'react';
import {
   useSelector , useDispatch
    } from 'react-redux';

import { Link, 
  useNavigate
 } from 'react-router-dom';

import ProfileDD from './ProfileDD';
import NotificationDD from './NotificationDD';
// import UserImage from '../../assets/img/icons/users1.svg'
import { logout } from '../../slices/authSlice/userSilce';

const Header = () => {

   const { user: currentUser } = useSelector((state) => state.user);
  // const { token: Usertoken } = useSelector((state) => state.user);

  const dispatch = useDispatch();
  const navigate = useNavigate();



  const handleLogoutClick = () => {
    dispatch(logout(navigate('/', { replace: true })));
  };
  console.log(currentUser , 'currentUser')


  return (
    <>
      <div className="header">
        <div className="header-left active">
          <Link to=''  className="logo">
            <img src="assets/img/logo.png" alt="" />
          </Link>
          <Link to="/" className="logo-small">
            <img src="assets/img/logo-small.png" alt="" />
          </Link>
          <a id="toggle_btn" href="/">{" "}</a>
        </div>
        <a id="mobile_btn" className="mobile_btn" href="#sidebar">
          <span className="bar-icon">
            <span />
            <span />
            <span />
          </span>
        </a>
        <ul className="nav user-menu">
          <li className="nav-item">
            <div className="top-nav-search d-none">
              <a href="/" className="responsive-search">
                <i className="fa fa-search" />
              </a>
              <form action="#">
                <div className="searchinputs">
                  <input type="text" placeholder="Search Here ..." />
                  <div className="search-addon">
                    <span>
                      <img src="assets/img/icons/closes.svg" alt="img" />
                    </span>
                  </div>
                </div>
                <a className="btn" id="searchdiv">
                  <img src="assets/img/icons/search.svg" alt="img" />
                </a>
              </form>
            </div>
          </li>
          <li className="nav-item dropdown has-arrow flag-nav">
            <a
              className="nav-a dropdown-toggle d-none"
              data-bs-toggle="dropdown"
              href="/"
              role="button"
            >
              <img src="assets/img/flags/us1.png" alt="" height={20} />
            </a>
            <div className="dropdown-menu dropdown-menu-right">
              <a href="/" className="dropdown-item">
                <img src="assets/img/flags/us.png" alt="" height={16} /> English
              </a>
              <a href="/" className="dropdown-item">
                <img src="assets/img/flags/fr.png" alt="" height={16} /> French
              </a>
              <a href="/" className="dropdown-item">
                <img src="assets/img/flags/es.png" alt="" height={16} /> Spanish
              </a>
              <a href="/" className="dropdown-item">
                <img src="assets/img/flags/de.png" alt="" height={16} /> German
              </a>
            </div>
          </li>
          <li className="nav-item dropdown">
            <a
              href="/"
              className="dropdown-toggle nav-a"
              data-bs-toggle="dropdown"
            >
              <img src="assets/img/icons/notification-bing.svg" alt="img" />{" "}
              <span className="badge rounded-pill">4</span>
            </a>
            <div className="dropdown-menu notifications">
              <NotificationDD/>
            </div>
          </li>
          <li className="nav-item dropdown has-arrow main-drop">
            <a
              href="/"
              className="dropdown-toggle nav-a userset"
              data-bs-toggle="dropdown"
            >
              <span className="user-img">
                <img src="assets/img/profiles/avator1.jpg" alt="" />
                <span className="status online" />
              </span>
            </a>
            <div className="dropdown-menu menu-drop-user">
              {/* <div className="profilename">
                <div className="profileset">
                  <span className="user-img">
                    <img src="assets/img/profiles/avator1.jpg" alt="" />
                    <span className="status online" />
                  </span>
                  <div className="profilesets">
                    <h6>{currentUser.userName}</h6>
                    <h5>{currentUser.roleName}</h5>
                  </div>
                </div>
                <hr className="m-0" />
                <a className="dropdown-item" href="profile.html">
                  {" "}
                  <i className="me-2" data-feather="user" /> My Profile
                </a>
                <a className="dropdown-item" href="generalsettings.html">
                  <i className="me-2" data-feather="settings" />
                  Settings
                </a>
                <hr className="m-0" />
                <a className="dropdown-item logout pb-0" href="" onClick={handleLogoutClick}>
                  <img
                    src="assets/img/icons/log-out.svg"
                    className="me-2"
                    alt="img"
                  />
                  Logout
                </a>
              </div> */}
              <ProfileDD/>
            </div>
          </li>
        </ul>
        <div className="dropdown mobile-user-menu">
          <a
            href="/"
            className="nav-a dropdown-toggle"
            data-bs-toggle="dropdown"
            aria-expanded="false"
          >
            <i className="fa fa-ellipsis-v" />
          </a>
          <div className="dropdown-menu dropdown-menu-right">
            <a className="dropdown-item" href="profile.html">
              My Profile
            </a>
            <a className="dropdown-item" href="generalsettings.html">
              Settings
            </a>
            <a className="dropdown-item" href="" onClick={handleLogoutClick}>
              Logout
            </a>
          </div>
        </div>
      </div>

    </>
  );
};

export default Header;
