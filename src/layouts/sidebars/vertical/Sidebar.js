import React, { useState } from 'react';
// import { useSelector, useDispatch } from 'react-redux';
import {
  useLocation,
  Link
} from 'react-router-dom';
import SidebarData from '../sidebardata/SidebarData';
// import logo from '../../../assets/img/icons/calendars.svg'
// import SidebarDistributor from '../sidebardata/DistributorSidebarData';
// import SuperDistributorData from '../sidebardata/SPDistributorData';

// import HorizontalSidebarData from '../sidebardata/HorizontalSidebarData';
// import NavItemContainer from './NavItemContainer';
// import NavSubMenu from './NavSubMenu';
// import {
//   getProfileDetails,
//   userDeleteInitial,
//   userDeleteFailed,
//   // getProfilePlanDetails,
// } from '../../../slices/retailer/UserAppSlice/UserDetailsSlice';
// import { fetchData } from '../../../slices/authSlice/dataSlice';
// import { fetchUserControlData } from '../../../slices/authSlice/getControlSlice';

const Sidebar = () => {
  // const dispatch = useDispatch();
  const location = useLocation();
  const [activeBg, setActiveBg] = useState(null)
  // const currentURL = location.pathname.split('/').slice(0, -1).join('/');

  // const { user: currentUser } = useSelector((state) => state.user);
  // const { token: Usertoken } = useSelector((state) => state.user);





  // const toggle = () => {
  //   setCollapsed(!collapsed);
  // };
  // // const toggle1 = () => {
  // //   setCollapsed1(!collapsed1);
  // // };
  // const toggle2 = () => {
  //   setCollapsed2(!collapsed2);
  // };
  // const toggle3 = () => {
  //   setCollapsed3(!collapsed3);
  // };
  // const toggle0 = () => {
  //   setCollapsed0(!collapsed0);
  // };

  /* eslint-disable */




  return (
    <>
      <div className="site-logo" style={{ width: '240px' , position: "fixed" }}>
        {/* <a href="/" className="logo"> */}
        {/* <img src={logo} alt="site logo" className="main-logo" /> */}
        <a className="text-qode-ivory font-display text-xl sm:text-2xl font-medium hover:text-qode-amber transition-colors" href="/">Qode</a>
        {/* </a> */}
      </div>
      <div className="sidebar" id="sidebar">

        <div className="sidebar-inner slimscroll">

          <div id="sidebar-menu" className="sidebar-menu">
            <ul className='px-0'>
              {SidebarData.map((item, index) => (
                <li
                  key={index}
                  className={`
      ${location.pathname === item.href ? 'active' : ''} 
      ${item.children ? 'submenu' : ''} 
      ${activeBg === index ? 'subdrop' : ''}
    `}
                >
                  <Link to={item.href}>
                    <img src={item.icon} alt="img" />
                    <span>{item.title}</span>{" "}
                    {item.children && (
                      <span
                        className="menu-arrow"
                        onClick={() => setActiveBg(activeBg === index ? null : index)}
                      />
                    )}
                  </Link>
                  {item.children && (
                    <ul className={activeBg === index ? 'd-block' : 'd-none'}>
                      {item.children.map((child,) => (
                        <li >
                          <Link to={child.href} className={location.pathname === child.href ? 'active' : ''}
                          >{child.title}</Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="sidebar-footer">
          <div className="user-info">
            <div className="user-avatar">
              RN
              <span
                className="menu-arrow"
                // onClick={() => setActiveBg(activeBg === index ? null : index)}
              />
            </div>

            <div className="user-meta">
              <div className="user-plan text-end">CMP1Y</div>
              <div className="user-validity">Valid till Apr 19, 2025</div>
            </div>
          </div>
        </div>
      </div>
    </>

  );
};

export default Sidebar;
