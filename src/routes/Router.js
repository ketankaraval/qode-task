import { lazy } from 'react';
// import { Navigate } from 'react-router-dom';

import Loadable from '../layouts/loader/Loadable';

/****Layouts*****/
const FullLayout = Loadable(lazy(() => import('../layouts/FullLayout')));
const BlankLayout = Loadable(lazy(() => import('../layouts/BlankLayout')))


/***** Pages ****/
const SignUp = Loadable(lazy(() => import('../views/SignUp')))
const ForgetPassword = Loadable(lazy(() => import('../views/ForgetPassword')))
/******Admin Pages ******/
const SuperAdminDashboard = Loadable(lazy(() => import('../views/DashBoards/SuperAdminDashboard')))
const Portfolio = Loadable(lazy(() => import('../views/Admin/Portfolio/Portfolio')))

/*****Routes******/

const ThemeRoutes = [
  {
    path: '/',
    element: <FullLayout />,
    children: [
      { path: '/', element: <SuperAdminDashboard /> },
      { path: '/portfolio', element: <Portfolio /> },


    ],
  },
  //SUPER ADMIN SCREEN
  {
    path: '/',
    element: < BlankLayout />,
    children: [
      { path: '/signUp', element: <SignUp /> },
      { path: '/forgetPassword', element: <ForgetPassword /> },

    ],
  },
];

export default ThemeRoutes;
