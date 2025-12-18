import { Outlet } from 'react-router-dom';
// import { useSelector } from 'react-redux';
// import { Container } from 'reactstrap';
// import Header from './header/Header';
// // import Customizer from './customizer/Customizer';
import Sidebar from './sidebars/vertical/Sidebar';
// import HorizontalHeader from './header/HorizontalHeader';
// import HorizontalSidebar from './sidebars/horizontal/HorizontalSidebar';

const FullLayout = () => {


  return (
    <>
      {/* <div id="global-loader">
        <div className="whirly-loader"> </div>
      </div> */}
      <div className="main-wrapper">
        {/* <Header /> */}
        <Sidebar />
        <Outlet />
      </div>
    </>

  );
};

export default FullLayout;
