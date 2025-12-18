const CryptoJS = require('crypto-js');
/// when data need to transfer over the internet 
const  Encrypt = (str) => {
    const KEY = "12345678901234567890123456789012"; // 256-bit key (32 characters)
    const IV = "1234567890123456"; // 128-bit IV (16 characters)
    const key = CryptoJS.enc.Utf8.parse(KEY);
    const iv = CryptoJS.enc.Utf8.parse(IV);
  
    let encrypted = '';
  
    const srcs = CryptoJS.enc.Utf8.parse(str);
    encrypted = CryptoJS.AES.encrypt(srcs, key, {
      iv,
      mode: CryptoJS.mode.CBC,
      padding: CryptoJS.pad.Pkcs7
    });
  
    return encrypted.ciphertext.toString();
  }

  
// data used in javascript 
// const encryptedData = Encrypt(dataToEncrypt);
// console.log("Encrypted Data:", encryptedData);
// const  Encrypt = (str) => {
//   const KEY = "12345678901234567890123456789012"; // 256-bit key (32 characters)
//   const IV = "1234567890123456"; // 128-bit IV (16 characters)
//   const key = CryptoJS.enc.Utf8.parse(KEY);
//   const iv = CryptoJS.enc.Utf8.parse(IV);

//   let encrypted = '';

//   const srcs = CryptoJS.enc.Utf8.parse(str);
//   encrypted = CryptoJS.AES.encrypt(srcs, key, {
//     iv,
//     mode: CryptoJS.mode.CBC,
//     padding: CryptoJS.pad.Pkcs7
//   });

//   return encrypted.ciphertext.toString();
// }
/**when data comming from internet  */
  const Decrypt = (encryptedBase64) => {
    try {
      const KEY = "b14ca5898a4e4133bbce2ya2315a1916";
      const IV = "b14ca5898a4e4133"; 
      const key = CryptoJS.enc.Utf8.parse(KEY);
      const iv = CryptoJS.enc.Utf8.parse(IV);
      const encryptedData = CryptoJS.enc.Base64.parse(encryptedBase64);
  
      // Decrypt the data using the key, IV, and other settings
      const decrypted = CryptoJS.AES.decrypt({ ciphertext: encryptedData }, key, {
        iv, // Use property shorthand for key: iv
        mode: CryptoJS.mode.CBC,
        padding: CryptoJS.pad.Pkcs7
      });
  
      // Convert the decrypted WordArray to a Utf8 string
      const decryptedText = decrypted.toString(CryptoJS.enc.Utf8);
  
      if (decryptedText) {
        // Parse the decrypted JSON string into an object
        // const decryptedObject = JSON.parse(decryptedText);this line is for the local decryption 
        console.log("Decrypted Data: ", decryptedText);
      } else {
        console.error("Decryption produced empty data.");
      }
  
      return decryptedText;
    } catch (error) {
      console.error("Decryption error:", error.message);
      return null;
    }
  };
  /// when data is coming from js or react project 

  console.log(Encrypt(''))
  const decryptedData = Decrypt('/+oKQZ5Qofj2NNi8L1arzUS4GHc4/Yr1xXrTMpOJFCv1SPDft0e5ukTzN1ZVh8RkVq94IStb+PWrP7+CNBzsOLKjKjS3XAIYe918mlPGbP0XUmR8TaRvBGsmGbwX+g7CWizlA0nvSFEZUVAWkgMWmJPYm6Ca4k+UQhG1kpu8fxzENHX34hxM1GCHQTRRKeQjGJeBpp60k7DkquDSNDe88rEvYQ5rf4iEDlga0F8keTK4jS0bRdLLCrZplf16saV/08T5LcD+BdbgFfmugaB2VHFVJrdQsp0euJHHyUqPvCWTwiWd6caabTwSFHxWKenbtqGNFNm+amTK9a669oSZmAhIG9tNjNxtCgo6wEzjJVCMRy20rQHVfuqdW+T6NkgvTdsuFqEskJQKiMS5ly0xDNxxtkKnBQtqjeVE3tklymG07FFkV7lSexnfl4fqEttf6ie3OMwYzqx9/gsqRaEpTts+V7CfygInwIagifKCoDyw7bxS6G+74yEHglty7IgbgmySbh5n1TkmOi9YpatpDIerHSdN5Pyz4VrpNboKHai5hHGUT38BvK9wNxuUi9UPDMJ4TUtUj5rh0UUemGMqmxL4GL1rNsu1aPM+uPWDE3xePdiSqutaV7wZ376gj5BoP6m2+pwxi/hniX2oNm8ZOZO0oH0iVP4dMzHgAa/UupfYoKLK/u1IW0If4wHIL628n6k9E+Cr9BsX2qvc+t3UJHZEkpEVN49Ysofh7oyuwoIdd9IN6yHCa11p5Lqxig48VLpRShDHlcRLYNepVcjNpbS6TfB7XKL208vuAfeWWAopODjE+lQTAKX/19F0BksoKBh8QKZaeu6iScpnNN7UocKUODHn1hbsYpzh56+CUuLgTbY0bK+yo7mkzx0xQ+dqbvvwdgYBc3I4uizDOCF8DCerZwZZZDyqUKaOD2TErFLCARv/+7kEk5vw4qq/tVuXrcK/f+rMxJNVVSoaFm6ubA==');
console.log("Decrypted Data:", JSON.parse(JSON.parse(decryptedData)));