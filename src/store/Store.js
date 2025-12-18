import {
  configureStore,
  // applyMiddleware
} from '@reduxjs/toolkit';

// admin
import CustomizerReducer from './customizer/CustomizerSlice';
import userReducer from '../slices/authSlice/userSilce';
import CommonReducer from '../slices/admin/Common/Common'

export const store = configureStore(
  {
    reducer: {
      user: userReducer,
      Customizer:CustomizerReducer,
      Common : CommonReducer
    },
  },
);

export default store;
