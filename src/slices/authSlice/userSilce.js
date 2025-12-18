import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { Encrypt, Decrypt } from '../../middleware/CryptoMiddleWare';
import axiosInstance from '../../configs/axiosConfig'; // Updated axios instance


const header = {
  // Accept: 'application/x-www-form-urlencoded,text/plain,*/*',
  // 'Content-Type': 'application/x-www-form-urlencoded',
  Accept: 'application/json',
  'Content-Type': 'application/json',
};
function generateUniqueTabId() {
  return `${Date.now()}-${Math.random().toString(36).substring(2, 15)}`;
}
function generateUniqueTabId2() {
  return `${Date.now()}-${Math.random().toString(36).substring(2, 25)}`;
}
// Check if tabId is already in sessionStorage, if not, generate and store it
let tabId = sessionStorage.getItem('tabId');
if (!tabId) {
  tabId = generateUniqueTabId();
  sessionStorage.setItem('tabId', tabId);
}
let tabId2 = sessionStorage.getItem('tabId2');
if (!tabId2) {
  tabId2 = generateUniqueTabId2();
  sessionStorage.setItem('tabId2', tabId2);
}
// console.log(tabId);
// const user = JSON.parse(sessionStorage.getItem(`user${tabId}`));
// const initialState = user ? { isLoggedIn: true, user } : { isLoggedIn: false, user: '' };
const CryptoJS = require('crypto-js');

const key =
  'eyJhbGciOiJIUzI1NiJ9.eyJSb2xlIjoiQWRtaW4iLCJJc3N1ZXIiOiJJc3N1ZXIiLCJVc2VybmFtZSI6IkphdmFJblVzZSIsImV4cCI6MTY4Mzk2MzQwNSwiaWF0IjoxNjgzOTYzNDA1fQ.eHXysz4LDwqHLjsVUr5RwnYdSIw72Wf7Mv7JlDJh2AI';
const user = JSON.parse(sessionStorage.getItem(`user${tabId}`))
  ? JSON.parse(
    CryptoJS.AES.decrypt(JSON.parse(sessionStorage.getItem(`user${tabId}`)), key).toString(
      CryptoJS.enc.Utf8,
    ),
  )
  : null;
const token = JSON.parse(sessionStorage.getItem(`token${tabId2}`))
  ? JSON.parse(
    CryptoJS.AES.decrypt(JSON.parse(sessionStorage.getItem(`token${tabId2}`)), key).toString(
      CryptoJS.enc.Utf8,
    ),
  )
  : null;

const initialState = user
  ? { isLoggedIn: true, user, token }
  : { isLoggedIn: false, user: '', token: '' };

export const login = createAsyncThunk('user/login', async (data) => {
  const rowData = {
    userName: data.userName,
    password: data.userPassword,
    // lattitude: `${data.lat}`,
    // longitude: `${data.lng}`,
    // roleName: '',
    // // ipAdress: data.ipAddress,
    // device: data.browserName,
    // ipAddress: '152.58.16.243',
  };
  const response = await fetch(
    `${process.env.REACT_APP_API_ENDPOINT}api/Auth/Login`,
    {
      method: 'POST',
      headers: header,
      body: Encrypt(JSON.stringify(rowData)),
      // body: JSON.stringify(rowData)
    },
  );
  const res = await response.text();
  console.log(res, Decrypt(res))
  // console.log(JSON.parse(res) , 'res')
  const UserData = JSON.parse(Decrypt(res));
  console.log(UserData, 'UserData')
  // const UserData = JSON.parse(res)
  if (UserData.token) {
    const Login = CryptoJS.AES.encrypt(JSON.stringify(UserData.result), key).toString();
    const userToken = CryptoJS.AES.encrypt(JSON.stringify(UserData.token), key).toString();
    // sessionStorage.setItem('user', JSON.stringify(Login));
    sessionStorage.setItem(`token${tabId2}`, JSON.stringify(userToken));
    sessionStorage.setItem(`user${tabId}`, JSON.stringify(Login));
    return UserData;
  }
  if (!res.isSuccess) {
    return UserData;
  }
  return UserData;
});
export const UpdatePersonalDetails = createAsyncThunk(
  'user/login',
  async (data) => {
    const rowData = {
      userName: data.userName,
      password: data.userPassword,
    };
    const response = await axiosInstance.post(
      `${process.env.REACT_APP_API_ENDPOINT}/UpdatePersonalDetails`,
      rowData,
      {
        headers: header,
      }
    );
    const UserData = response.data
    if (UserData.token) {
      const Login = CryptoJS.AES.encrypt(JSON.stringify(UserData.result), key).toString();
      const userToken = CryptoJS.AES.encrypt(JSON.stringify(UserData.token), key).toString();
      // sessionStorage.setItem('user', JSON.stringify(Login));
      sessionStorage.setItem(`token${tabId2}`, JSON.stringify(userToken));
      sessionStorage.setItem(`user${tabId}`, JSON.stringify(Login));
      return UserData;
    }
    return response.data;
  }
);

export const validateOTPVerify = createAsyncThunk('user/validateOTPVerify', async (data) => {
  const rowData = {
    userName: data.UserName,
    password: data.Password,
    lattitude: `${data.lat}`,
    longitude: `${data.lng}`,
    // ipAdress: data.ipAddress,
    ipAdress: '152.58.16.243',
  };
  // ;
  const response = await fetch(
    `${process.env.REACT_APP_API_ENDPOINT}Users/ValidateOTP?Otp=${data.OTP.OTP}`,
    {
      method: 'POST',
      headers: header,
      body: JSON.stringify(rowData),
    },
  );
  const res = await response.json();
  const UserData = JSON.parse(res);
  if (UserData.Token) {
    sessionStorage.setItem(`${tabId2}`, JSON.stringify(UserData.Token));
    sessionStorage.setItem(`${tabId}`, JSON.stringify(UserData.data[0]));
    return UserData;
  }
  if (!res.IsSuccess) {
    return UserData;
  }
  return UserData;
});
export const CheckUserExitforgotPassword = createAsyncThunk(
  'user/CheckUserExitforgotPassword',
  async (params) => {
    console.log(params);
    const response = await fetch(
      `${process.env.REACT_APP_API_ENDPOINT}UserRegistration/CheckUserPresent?MobileNo=${params.UserName}`,
      {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
      },
    );
    const res = await response.text();
    const UserData = JSON.parse(JSON.parse(Decrypt(res)));
    if (UserData.IsSuccess) {
      return UserData;
    }
    if (!UserData.IsSuccess) {
      return UserData;
    }
    return UserData;
  },
);
export const ForgotPasswordSubmit = createAsyncThunk(
  'user/ForgotPasswordSubmit',
  async (params) => {
    const rowData = {
      userID: params.userID,
      username: params.userName,
      password: params.password,
    };
    const response = await fetch(
      `${process.env.REACT_APP_API_ENDPOINT}UserRegistration/UpdatePassword`,
      {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
        body: Encrypt(JSON.stringify(rowData)),
      },
    );
    const res = await response.text();
    const UserData = JSON.parse(JSON.parse(Decrypt(res)));
    if (UserData.IsSuccess) {
      return UserData;
    }
    if (!UserData.IsSuccess) {
      return UserData;
    }
    return UserData;
  },
);
export const forgotPassword = createAsyncThunk('user/forgotPassword', async (params) => {
  const response = await fetch(
    `${process.env.REACT_APP_API_ENDPOINT}api/Users/ForgetPassword?Username=${params.UserName.UserName}&MobileNo=${params.UserName.mobileNumber}`,
    {
      method: 'GET',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
    },
  );
  const data = await response.json();
  const res = JSON.parse(data);
  if (res.IsSuccess) {
    return res;
  }
  if (!res.IsSuccess) {
    return res;
  }
  return res;
});
export const logout = () => {
  sessionStorage.removeItem('user');
  sessionStorage.removeItem('token');
  sessionStorage.clear();
  sessionStorage.clear();
};
export const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    loginSuccess(state, action) {
      return { ...state, user: action.payload.result, token: action.payload.token };
    },
    loginFailed(state, action) {
      return { ...state, loginResponse: { status: true, msg: action.payload } };
    },
    setLoginStatesFalse(state) {
      return { ...state, fetchError: false };
    },
  },
});
export const { loginSuccess, loginToken, loginFailed } = userSlice.actions;
export default userSlice.reducer;
