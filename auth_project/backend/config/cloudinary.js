
// import { v2 as cloudinary } from "cloudinary";

// cloudinary.config({
//   cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
//   api_key: process.env.CLOUDINARY_API_KEY,
//   api_secret: process.env.CLOUDINARY_API_SECRET
// });

// export default cloudinary;

import dotenv from "dotenv";
dotenv.config();

import { v2 as cloudinary } from "cloudinary";

// Check environment variables without exposing secrets
console.log("Cloudinary ENV CHECK:", {
  CLOUD_NAME: !!process.env.CLOUDINARY_CLOUD_NAME,
  API_KEY: !!process.env.CLOUDINARY_API_KEY,
  API_SECRET: !!process.env.CLOUDINARY_API_SECRET
});

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET
});

export default cloudinary;