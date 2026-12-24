// src/features/media/queries/getUploadSignature.query.js
import { v2 as cloudinary } from "cloudinary";
import { CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET } from "../../../config/env.js";

export function getUploadSignatureQuery() {
  const params = {
    timestamp: Math.round(Date.now() / 1000),
    folder: "chatverse",
    allowed_formats: "jpg,png,gif,webp",
  };

  return {
    cloudName: CLOUDINARY_CLOUD_NAME,
    apiKey: CLOUDINARY_API_KEY,
    params,
    signature: cloudinary.utils.api_sign_request(params, CLOUDINARY_API_SECRET),
  };
}