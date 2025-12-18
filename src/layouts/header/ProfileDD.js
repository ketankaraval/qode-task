import React from 'react';
import {  useNavigate } from 'react-router-dom';
import { useSelector,useDispatch  } from 'react-redux';
import { logout } from '../../slices/authSlice/userSilce';

const ProfileDD = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { user: currentUser } = useSelector((state) => state.user);

  const handleLogoutClick = () => {
    dispatch(logout(navigate('/', { replace: true })));
  };

  return (
    <div className="profilename">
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
    <a className="dropdown-item" href="">
      {" "}
      <i className="me-2" data-feather="user" /> My Profile
    </a>
    <a className="dropdown-item" href="">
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
  </div>
  );
};

export default ProfileDD;
