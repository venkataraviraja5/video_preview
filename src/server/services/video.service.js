import { v2 as cloudinary } from "cloudinary";
import fs from "fs";
import path from "path";
import os from "os";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export const videoService = async (req) => {
  // Get formData from request
  const formData = await req.formData();
  const file = formData.get("video"); // "video" should match your form field name

  if (!file) throw new Error("No video file uploaded");

  console.log(file,'fileeeeeeee')

  // Convert file to buffer
  const arrayBuffer = await file.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);

  // Save temp file to OS temp folder
  const tempInput = path.join(os.tmpdir(), `input-${Date.now()}.mp4`);
  fs.writeFileSync(tempInput, buffer);
  console.log("Temp video saved at:", tempInput);

//   // Upload to Cloudinary
//   const uploaded = await cloudinary.uploader.upload(tempInput, {
//     resource_type: "video",
//     folder: "videos", // optional folder in Cloudinary
//   });

//   // Delete temp file after upload
//   fs.unlinkSync(tempInput);

  return `Video uploaded successfully`;
};
