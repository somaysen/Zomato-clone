const ImageKit = require("imagekit");
require("dotenv").config();


const imagekit = new ImageKit({
  publicKey: process.env.IMAGEKIT_PUBILE_KEY,   
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
  urlEndpoint: process.env.IMAGEKIT_URL,
});

async function uploadFile(file, fileName) {
  try {
    const result = await imagekit.upload({
      file, // can be base64, binary buffer, or file URL
      fileName,
    });
    return result;
  } catch (error) {
    console.error("❌ Error uploading file to ImageKit:", error);
    throw error;
  }
}

module.exports = { uploadFile };
