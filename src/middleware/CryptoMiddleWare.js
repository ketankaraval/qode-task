// cryptoMiddleware.js
import CryptoJS from 'crypto-js';
// 128-bit IV (16 characters)


export const Encrypt = (str) => {
  const KEY = 'b14ca5898a4e4133bbce2ya2315a1916'; // 256-bit key (32 characters)
  const IV = 'b14ca5898a4e4133'; // 128-bit IV (16 characters)
  const key = CryptoJS.enc.Utf8.parse(KEY);
  const iv = CryptoJS.enc.Utf8.parse(IV);

  let encrypted = '';
  const srcs = CryptoJS.enc.Utf8.parse(str);

  encrypted = CryptoJS.AES.encrypt(srcs, key, {
    iv,
    mode: CryptoJS.mode.CBC,
    padding: CryptoJS.pad.Pkcs7,
  });
  return encrypted.ciphertext.toString();
};

export const Decrypt = (encryptedBase64) => {
  try {
    const KEY = 'b14ca5898a4e4133bbce2ya2315a1916';
    const IV = 'b14ca5898a4e4133';
    const key = CryptoJS.enc.Utf8.parse(KEY);
    const iv = CryptoJS.enc.Utf8.parse(IV);
    const encryptedData = CryptoJS.enc.Base64.parse(encryptedBase64);

    // Decrypt the data using the key, IV, and other settings
    const decrypted = CryptoJS.AES.decrypt({ ciphertext: encryptedData }, key, {
      iv, // Use property shorthand for key: iv
      mode: CryptoJS.mode.CBC,
      padding: CryptoJS.pad.Pkcs7,
    });

    // Convert the decrypted WordArray to a Utf8 string
    const decryptedText = decrypted.toString(CryptoJS.enc.Utf8);

    return decryptedText;
  } catch (error) {
    console.error('Decryption error:', error.message);
    return null;
  }
};

// const cryptoMiddleware = () => (next) => (action) => {
//   if (action.meta && action.meta.encrypt) {
//     const encrypted = Encrypt(JSON.stringify(action.payload.body));
//     action.payload.body = {
//       iv: IV,
//       data: encrypted,
//     };
//   }

//   next(action);

//   if (action.meta && action.meta.decrypt) {
//     action.payload.then((response) => {
//       return JSON.parse(Decrypt(response));
//     });
//   }
// };

// export default cryptoMiddleware;
