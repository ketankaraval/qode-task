import axios from 'axios';
import { Encrypt, Decrypt } from '../middleware/CryptoMiddleWare';

// A function to show/hide spinner (you can replace this with your own spinner logic)
const showSpinner = () => {
  // You may use the state management library or a global state to manage the loading state
  // For simplicity, we'll use a DOM manipulation here
  const spinner = document.getElementById('global-loader');
  //console.log("showSpinner",spinner);
  if (spinner) {
    spinner.style.display = 'block';
  }
};

const hideSpinner = () => {
  const spinner = document.getElementById('global-loader');
  //console.log("showSpinner",spinner);
  if (spinner) {
    spinner.style.display = 'none';
  }
};

// Create axios instance
const axiosInstance = axios.create();

// Request interceptor to encrypt the payload and show spinner
axiosInstance.interceptors.request.use(
  (config) => {
    showSpinner(); // Show spinner on request start

    if (config.data) {
      const serializedData = JSON.stringify(config.data);
      console.log("Original Data:", config.data);
      console.log("Serialized Data (Before Encrypt):", serializedData);

      // Call Encrypt function and log the output
      const encryptedData = Encrypt(serializedData);
      console.log("Encrypted Data:", encryptedData);

      // Assign the encrypted data back to config.data
      config.data = encryptedData;
    } 
    return config;
  },
  (error) => {
    hideSpinner(); // Hide spinner if there's a request error
    return Promise.reject(error);
  }
);

// Response interceptor to decrypt the response and hide spinner
axiosInstance.interceptors.response.use(
  (response) => {
    hideSpinner(); // Hide spinner on response

    if (response.data) {
      // Decrypt response data if present
      const decryptedData = Decrypt(response.data);
      response.data = JSON.parse(decryptedData);
    }
    return response;
  },
  (error) => {
    hideSpinner(); // Hide spinner if there's a response error
    return Promise.reject(error);
  }
);

export default axiosInstance;
