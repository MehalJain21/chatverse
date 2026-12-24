// features/chat/api/upload.api.js
import { chatApi } from "./chat.api";

export async function uploadImage(token, file) {
  const { cloudName, apiKey, params, signature } = await chatApi.getUploadSignature(token);

  const form = new FormData();
  Object.entries({ ...params, api_key: apiKey, signature, file }).forEach(([key, value]) =>
    form.append(key, value)
  );

  const response = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/image/upload`, {
    method: "POST",
    body: form,
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.error?.message || "Upload failed");
  return data.secure_url;
}